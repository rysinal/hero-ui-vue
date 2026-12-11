import { readFileSync } from 'node:fs'
import { basename, dirname, resolve } from 'node:path'
import MarkdownIt from 'markdown-it'
import container from 'markdown-it-container'
import { createHighlighter } from 'shiki'
import type { Plugin } from 'vite'
import zhPages from '../locales/zh-CN/pages.json' with { type: 'json' }
import zhHeadings from '../locales/zh-CN/headings.json' with { type: 'json' }
import zhPhrases from '../locales/zh-CN/phrases.json' with { type: 'json' }

const markdown = new MarkdownIt({ linkify: true })
  .use(container, 'preview')
  .use(container, 'code-group')

type Token = ReturnType<typeof markdown.parse>[number]
type Highlight = (code: string, language: string) => string
type ChinesePage = { slug: string; guide?: boolean }

const text = (token: Token) => token.children?.map(child => child.content).join('').trim() ?? token.content
const slug = (value: string) => value.normalize('NFKD').replace(/\p{Mark}/gu, '').toLowerCase()
  .replace(/[^\p{Letter}\p{Number}]+/gu, '-').replace(/^-|-$/g, '').replace(/^\d/, digit => `_${digit}`)

function localizedHeading(title: string) {
  const translated = (zhHeadings as Record<string, string>)[title]
  if (translated) return translated
  return title.replace(/ (Props|Events|Slots?)$/, (_, name: string) => ` ${{ Props: '属性', Events: '事件', Slot: '插槽', Slots: '插槽' }[name as 'Props' | 'Events' | 'Slots' | 'Slot']}`)
}

function localizeInline(token: Token, translation?: string) {
  if (translation) {
    token.content = translation
    token.children = markdown.parseInline(translation, {})[0].children
  }
  for (const child of token.children ?? []) {
    if (child.type !== 'link_open') continue
    const href = child.attrGet('href')
    if (href && /^\/(components|guide)(\/|$)/.test(href)) child.attrSet('href', `/zh${href}`)
  }
}

function moveImportBelowUsage(tokens: Token[]) {
  const sections = tokens.flatMap((token, index) => token.tag === 'h2' && token.type === 'heading_open' ? [index] : [])
  const [importAt, usageAt, end = tokens.length] = sections
  if (sections.length < 2 || text(tokens[importAt + 1]) !== 'Import' || text(tokens[usageAt + 1]) !== 'Usage') return
  if (!tokens.slice(usageAt, end).some(token => token.type === 'container_preview_open')) return
  const importSection = tokens.splice(importAt, usageAt - importAt)
  tokens.splice(end - importSection.length, 0, ...importSection)
}

export function parseDoc(source: string, chinese?: ChinesePage) {
  const tokens = markdown.parse(source, {})
  moveImportBelowUsage(tokens)
  const used = new Set<string>()
  const pageCopy = chinese ? (zhPages as Record<string, string[]>)[chinese.slug] : undefined
  const headings = tokens.flatMap((token, index) => {
    if (token.type !== 'heading_open') return []
    const label = tokens[index + 1]
    const title = text(label)
    const base = slug(title)
    let id = base
    for (let suffix = 1; used.has(id); suffix++) id = `${base}-${suffix}`
    used.add(id)
    token.attrSet('id', id)
    const heading = chinese && (token.tag === 'h1' && pageCopy
      ? chinese.guide || chinese.slug === 'index' ? pageCopy[0] : `${title} ${pageCopy[0]}`
      : localizedHeading(title))
    if (heading) localizeInline(label, heading)
    return [{ title: heading || title, id, level: Number(token.tag.slice(1)) }]
  })
  const [heading, ...outline] = headings
  const body = tokens.slice(3)
  const intro = body[0]?.type === 'paragraph_open' ? body.splice(0, 3)[1] : undefined
  if (chinese) {
    if (intro) localizeInline(intro, pageCopy?.[1])
    body.forEach((token, index) => {
      if (token.type === 'inline' && body[index - 1]?.type !== 'heading_open') {
        localizeInline(token, (zhPhrases as Record<string, string>)[token.content.replace(/\s+/g, ' ')])
      }
    })
  }
  return {
    title: heading?.title ?? '', id: heading?.id ?? '', headings: outline,
    description: intro ? text(intro) : pageCopy?.[1] ?? '', intro: intro ? markdown.renderer.renderInline(intro.children ?? [], markdown.options, {}) : '',
    body,
  }
}

export function previewPath(tokens: Token[], file: string) {
  const match = /^demo-preview=(\.\.\/demos\/[\w-]+\.vue)$/.exec(tokens.find(token => token.type === 'inline')?.content.trim() ?? '')
  if (!match) throw new Error(`Invalid demo reference in ${file}`)
  return resolve(dirname(file), match[1])
}

const readSample = (token: Token, highlight: Highlight) => {
  const [language, name] = token.info.trim().split(/\s+/, 2)
  return { title: name?.slice(1, -1) ?? language, source: token.content.trimEnd(), html: highlight(token.content.trimEnd(), language) }
}

function renderBlocks(body: Token[], file: string, highlight: Highlight, renderDemo: (path: string) => string) {
  const blocks: string[] = []
  let prose: Token[] = []
  const add = (block: unknown) => blocks.push(JSON.stringify(block))
  const flush = () => {
    if (prose.length) add({ type: 'html', html: markdown.renderer.render(prose, markdown.options, {}) })
    prose = []
  }
  for (let index = 0; index < body.length; index++) {
    const token = body[index]
    if (token.type === 'fence' && token.level === 0) {
      flush()
      add({ type: 'code', samples: [readSample(token, highlight)] })
    } else if (token.type === 'container_preview_open' || token.type === 'container_code-group_open') {
      flush()
      const close = token.type.replace(/_open$/, '_close')
      const tokens = body.slice(index + 1, body.findIndex((item, i) => i > index && item.type === close))
      index += tokens.length + 1
      if (token.type === 'container_preview_open') blocks.push(renderDemo(previewPath(tokens, file)))
      else add({ type: 'code', samples: tokens.filter(item => item.type === 'fence').map(item => readSample(item, highlight)) })
    } else prose.push(token)
  }
  flush()
  return blocks
}

export function docsMarkdown(): Plugin {
  let highlighter: ReturnType<typeof createHighlighter> | undefined
  return {
    name: 'hero-docs-markdown',
    enforce: 'pre',
    async transform(source, id) {
      if (!/\.md\?docs-(?:meta|page)(?:-zh)?$/.test(id)) return
      const [file, mode] = id.split('?')
      const chinese = mode.endsWith('-zh') ? { slug: basename(file, '.md'), guide: file.includes('/guide/') } : undefined
      const { body, intro, ...meta } = parseDoc(source, chinese)
      if (mode.startsWith('docs-meta')) return `export default ${JSON.stringify(meta)}`
      highlighter ??= createHighlighter({ themes: ['github-light', 'github-dark'], langs: ['vue', 'ts', 'bash', 'css', 'html'] })
      const syntax = await highlighter
      const highlight: Highlight = (code, lang) => syntax.codeToHtml(code, {
        lang: syntax.getLoadedLanguages().includes(lang) ? lang : 'text',
        themes: { light: 'github-light', dark: 'github-dark' },
        defaultColor: false,
      })
      const imports: string[] = []
      const blocks = renderBlocks(body, file, highlight, (path) => {
        this.addWatchFile(path)
        const name = `Demo${imports.length}`
        imports.push(`import ${name} from ${JSON.stringify(path)};`)
        const id = basename(path, '.vue')
        const source = readFileSync(path, 'utf8').trim()
        const html = highlight(source.replaceAll(' v-bind="$attrs"', ''), 'vue')
        return `{type:'demo',id:${JSON.stringify(id)},source:${JSON.stringify(source)},html:${JSON.stringify(html)},component:${name}}`
      })
      return `${imports.join('\n')}\nexport default {...${JSON.stringify({ ...meta, intro })},blocks:[${blocks.join(',')}]}`
    },
  }
}
