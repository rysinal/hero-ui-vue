import { computed } from 'vue'
import { useRoute } from 'vue-router'

export const locales = ['en', 'zh'] as const
export type Locale = typeof locales[number]

export function localizedPath(path: string, locale: Locale) {
  const canonical = path.replace(/^\/zh(?=\/|$)/, '') || '/'
  return locale === 'zh' ? `/zh${canonical}` : canonical
}

const en = {
  siteSummary: 'HeroUI Vue component documentation and interactive examples.',
  home: 'HeroUI Vue home', skip: 'Skip to content', actions: 'Site actions', sidebar: 'Sidebar',
  search: 'Search documentation', searchInput: 'Search components and sections', searchPlaceholder: 'Search documentation...',
  searchResults: 'Search results', searchClose: 'Close search', noResults: 'No results',
  github: 'GitHub repository', dark: 'Switch to dark mode', light: 'Switch to light mode',
  openNavigation: 'Open navigation', closeNavigation: 'Close navigation', documentation: 'Documentation',
  sections: 'Documentation sections', guide: 'Guide', components: 'Components', installation: 'Installation',
  directoryDescription: 'HeroUI Vue component library', filter: 'Filter components', noComponents: 'No matching components.',
  outline: 'On this page', resources: 'Resources', pageSource: 'Page source', copyPage: 'Copy page link',
  previous: 'Previous', next: 'Next', adjacent: 'Adjacent pages', source: 'Source code', packageManager: 'Package manager',
  copyCode: 'Copy code', copied: 'Copied', copyFailed: 'Copy failed', viewCode: 'View code', hideCode: 'Hide code',
  example: 'Live example', controls: 'Controls', showControls: 'Show controls', hideControls: 'Hide controls', reset: 'Reset', default: 'Default',
  notFound: 'Page not found', notFoundDescription: 'The requested documentation page does not exist.', browse: 'Browse components',
}

export const messages = {
  en,
  zh: {
    siteSummary: 'HeroUI Vue 组件文档与可交互示例。',
    home: 'HeroUI Vue 首页', skip: '跳至正文', actions: '站点操作', sidebar: '侧栏',
    search: '搜索文档', searchInput: '搜索组件和章节', searchPlaceholder: '搜索文档…',
    searchResults: '搜索结果', searchClose: '关闭搜索', noResults: '没有找到结果',
    github: 'GitHub 仓库', dark: '切换至深色模式', light: '切换至浅色模式',
    openNavigation: '打开导航', closeNavigation: '关闭导航', documentation: '文档',
    sections: '文档分类', guide: '指南', components: '组件', installation: '安装',
    directoryDescription: 'HeroUI Vue 组件库', filter: '筛选组件', noComponents: '没有匹配的组件。',
    outline: '本页目录', resources: '资源', pageSource: '页面源码', copyPage: '复制页面链接',
    previous: '上一篇', next: '下一篇', adjacent: '相邻页面', source: '源码', packageManager: '包管理器',
    copyCode: '复制代码', copied: '已复制', copyFailed: '复制失败', viewCode: '查看代码', hideCode: '收起代码',
    example: '交互示例', controls: '参数设置', showControls: '显示参数设置', hideControls: '隐藏参数设置', reset: '重置', default: '默认',
    notFound: '找不到页面', notFoundDescription: '请求的文档页面不存在。', browse: '浏览组件',
  } satisfies Record<keyof typeof en, string>,
}

export function useDocsI18n() {
  const route = useRoute()
  const locale = computed<Locale>(() => /^\/zh(?:\/|$)/.test(route.path) ? 'zh' : 'en')
  return {
    locale,
    msg: computed(() => messages[locale.value]),
    path: (href: string) => localizedPath(href, locale.value),
  }
}
