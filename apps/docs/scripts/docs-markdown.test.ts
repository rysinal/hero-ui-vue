import { describe, expect, it } from 'vitest'
import { parseDoc, previewPath } from './docs-markdown'

describe('docs markdown', () => {
  it('puts a live Usage first while keeping the Import anchor and repeated heading ids', () => {
    const page = parseDoc([
      '# Tooltip', '', 'A tooltip.', '',
      '## Import', '', '```ts', 'import { Tooltip } from "library"', '```', '',
      '## Usage', '', ':::preview', '', 'demo-preview=../demos/tooltip-basic.vue', '', ':::', '',
      '## API', '', '### Tooltip', '', '### Tooltip.Trigger / Tooltip.Arrow',
    ].join('\n'))

    expect(page.description).toBe('A tooltip.')
    expect(page.headings.map(({ id }) => id)).toEqual(['usage', 'import', 'api', 'tooltip-1', 'tooltip-trigger-tooltip-arrow'])
    const start = page.body.findIndex(token => token.type === 'container_preview_open')
    expect(previewPath(page.body.slice(start + 1), '/repo/components/tooltip.md')).toBe('/repo/demos/tooltip-basic.vue')
  })

  it('does not move the Import section on a noninteractive guide', () => {
    const page = parseDoc('# Quick Start\n\n## Import\n\nA code example.\n\n## Usage\n\nUse it here.')
    expect(page.headings.map(({ id }) => id)).toEqual(['import', 'usage'])
  })

  it('localizes a guide but keeps its original chapter links and code', () => {
    const source = '# Installation\n\n## Next Steps\n\n[Components](/components/)\n\n```ts\nimport Vue from "vue"\n```'
    const page = parseDoc(source, { slug: 'installation', guide: true })
    expect(page.title).toBe('安装')
    expect(page.headings).toEqual([{ id: 'next-steps', title: '下一步', level: 2 }])
    expect(page.body.find(token => token.type === 'fence')?.content).toBe('import Vue from "vue"\n')
    const link = page.body.flatMap(token => token.children ?? []).find(token => token.type === 'link_open')
    expect(link?.attrGet('href')).toBe('/zh/components/')
  })
})
