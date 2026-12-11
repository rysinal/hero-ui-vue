import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { JSDOM } from 'jsdom'
import { parseDoc, previewPath } from './docs-markdown.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const checkBuild = process.argv.includes('--built')
const expected = process.env.PREVIOUS_DOCS_BUILD
let pageCount = 0
let demoCount = 0

function openMarkup(path) {
  return new JSDOM(readFileSync(path, 'utf8'))
}

function auditBuild(relative, source, demos, locale = 'en') {
  const prefix = locale === 'zh' ? 'zh/' : ''
  const output = resolve(root, '.vitepress/dist', prefix + relative.replace(/\.md$/, '.html'))
  const { window } = openMarkup(output)
  try {
    assert.equal(window.document.documentElement.lang, locale === 'zh' ? 'zh-CN' : 'en', `${prefix}${relative}: language`)
    const rendered = [...window.document.querySelectorAll('[data-docs-demo]')].map(demo => demo.getAttribute('data-docs-demo'))
    assert.deepEqual(rendered, demos, `${prefix}${relative}: rendered examples`)
    for (const heading of source.headings) assert.ok(window.document.getElementById(heading.id), `${prefix}${relative}: missing #${heading.id}`)
    if (locale === 'zh') assert.match(window.document.querySelector('h1').textContent, /\p{Script=Han}/u, `${relative}: Chinese title`)

    if (!expected || locale !== 'en') return
    const { window: previous } = openMarkup(resolve(expected, relative.replace(/\.md$/, '.html')))
    try {
      const inherited = [...previous.document.querySelectorAll('.vp-doc :is(h2,h3,h4)[id]')].map(heading => heading.id)
      for (const id of inherited) assert.ok(window.document.getElementById(id), `${relative}: legacy anchor #${id} was removed`)
    } finally {
      previous.close()
    }
  } finally {
    window.close()
  }
}

for (const directory of ['components', 'guide']) {
  for (const name of readdirSync(resolve(root, directory)).filter(name => name.endsWith('.md') && name !== 'index.md')) {
    const relative = `${directory}/${name}`
    const file = resolve(root, relative)
    const page = parseDoc(readFileSync(file, 'utf8'))
    assert.ok(page.title, `${relative}: missing title`)
    const demos = page.body.flatMap((token, index) => {
      if (token.type !== 'container_preview_open') return []
      const demo = previewPath(page.body.slice(index + 1, index + 4), file)
      assert.ok(existsSync(demo), `${relative}: missing ${demo}`)
      return [demo.split('/').at(-1).replace(/\.vue$/, '')]
    })
    if (checkBuild) {
      auditBuild(relative, page, demos)
      auditBuild(relative, page, demos, 'zh')
    }
    pageCount++
    demoCount += demos.length
  }
}

console.log(`${pageCount} documentation pages and ${demoCount} demo references${checkBuild ? ' match the static output in English and Chinese' : ' resolved'}.`)
