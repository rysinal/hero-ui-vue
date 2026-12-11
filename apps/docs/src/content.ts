import type { Component } from 'vue'
import { localizedPath, type Locale } from './i18n'

export interface Heading {
  id: string
  level: number
  title: string
}

interface DocMeta {
  id: string
  title: string
  description: string
  headings: Heading[]
}

export interface CodeSample {
  title: string
  source: string
  html: string
}

export type Block =
  | { type: 'html'; html: string }
  | { type: 'code'; samples: CodeSample[] }
  | { type: 'demo'; id: string; source: string; html: string; component: Component }

export type DocPage = DocMeta & { intro: string; blocks: Block[] }
export type DocLink = DocMeta & { path: string }

const sources = {
  en: import.meta.glob<DocPage>('../{components,guide}/*.md', { query: '?docs-page', import: 'default' }),
  zh: import.meta.glob<DocPage>('../{components,guide}/*.md', { query: '?docs-page-zh', import: 'default' }),
}
const metadata = {
  en: import.meta.glob<DocMeta>('../{components,guide}/*.md', { eager: true, query: '?docs-meta', import: 'default' }),
  zh: import.meta.glob<DocMeta>('../{components,guide}/*.md', { eager: true, query: '?docs-meta-zh', import: 'default' }),
}

function allDocs(locale: Locale) {
  return Object.entries(metadata[locale]).map(([file, meta]) => {
    const canonical = file.slice(2, -3).replace(/\/index$/, '/')
    return {
      ...meta,
      file,
      canonical,
      path: localizedPath(canonical, locale),
      load: sources[locale][file],
      english: metadata.en[file],
    }
  })
}

export const documents = { en: allDocs('en'), zh: allDocs('zh') }

const groups: [string, string, string][] = [
  ['Getting Started', '快速入门', 'introduction installation quick-start'],
  ['Buttons', '按钮', 'button button-group close-button toggle-button toggle-button-group'],
  ['Forms', '表单', 'checkbox checkbox-group description error-message field-error fieldset form input input-group input-otp label number-field radio radio-group search-field textfield textarea'],
  ['Date and Time', '日期与时间', 'calendar date-field date-picker date-range-picker range-calendar time-field'],
  ['Navigation', '导航', 'accordion breadcrumbs disclosure disclosure-group link pagination tabs'],
  ['Overlays', '浮层', 'alert-dialog drawer modal popover sheet toast tooltip'],
  ['Collections', '集合', 'dropdown list-box menu tag-group'],
  ['Controls', '控件', 'slider switch switch-group'],
  ['Feedback', '反馈', 'alert empty-state meter progress-bar progress-circle skeleton spinner'],
  ['Layout', '布局', 'card separator surface toolbar'],
  ['Media', '媒体', 'avatar avatar-group'],
  ['Pickers', '选择器', 'autocomplete combo-box select'],
  ['Typography', '排版', 'header kbd text typography'],
  ['Data Display', '数据展示', 'badge chip table tag'],
  ['Colors', '颜色', 'color-area color-field color-picker color-slider color-swatch color-swatch-picker'],
  ['Utilities', '辅助组件', 'scroll-shadow'],
]

function groupDocs(locale: Locale) {
  const docs = documents[locale]
  const bySlug = new Map(docs.map(doc => [doc.canonical.split('/').at(-1), doc]))
  const navigation = groups.map(([en, zh, slugs]) => ({
    label: locale === 'zh' ? zh : en,
    items: slugs.split(' ').flatMap(slug => bySlug.get(slug) ?? []),
  }))
  const linked = new Set(navigation.flatMap(group => group.items.map(doc => doc.path)))
  const ungrouped = docs.filter(doc => !linked.has(doc.path) && doc.canonical !== '/components/')
  if (ungrouped.length) navigation.push({ label: locale === 'zh' ? '更多' : 'More', items: ungrouped })
  return navigation
}

export const navigation = { en: groupDocs('en'), zh: groupDocs('zh') }
export const sourceRoot = 'https://github.com/rysinal/hero-ui-vue'
