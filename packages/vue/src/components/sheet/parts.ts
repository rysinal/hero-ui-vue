import { defineComponent, h } from 'vue'
import Sheet from './Sheet.vue'
import { useSheetContext } from './context'

function createPart(part: 'header' | 'body' | 'footer') {
  return defineComponent({
    name: `Sheet${part.charAt(0).toUpperCase()}${part.slice(1)}`,
    setup(_props, { slots }) {
      const context = useSheetContext()
      return () => h('div', { class: context.slots.value[part](), 'data-slot': `sheet-${part}` }, slots.default?.())
    },
  })
}

export const SheetHeader = createPart('header')
export const SheetBody = createPart('body')
export const SheetFooter = createPart('footer')

export const SheetNestedRoot = defineComponent({
  name: 'SheetNestedRoot',
  inheritAttrs: false,
  setup(_props, { attrs, slots }) {
    return () => h(Sheet, { ...attrs, isNested: true }, slots)
  },
}) as typeof Sheet
