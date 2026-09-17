import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { Tag, TagRemoveButton } from '../tag/index'
import { TagGroup, TagGroupList } from './index'

enableAutoUnmount(afterEach)

const press = (keyName: string) =>
  new KeyboardEvent('keydown', { key: keyName, bubbles: true, cancelable: true })

const flush = async (ticks = 2) => {
  for (let i = 0; i < ticks; i += 1) await nextTick()
}

const tag = (value: string, label = value, extra: Record<string, unknown> = {}) =>
  h(Tag, { value, ...extra }, () => label)

const mountGroup = (props: Record<string, unknown> = {}, tags: ReturnType<typeof tag>[] = []) => {
  const wrapper = mount(TagGroup, {
    attachTo: document.body,
    props: { label: 'Categories', selectionMode: 'single', ...props },
    slots: { default: () => tags },
  })
  const list = () => wrapper.find('[data-slot="tag-group-list"]').element as HTMLElement
  return { wrapper, list }
}

describe('TagGroup keyboard navigation', () => {
  it('keeps a single roving tab stop and skips the disabled tag', async () => {
    const { list } = mountGroup(
      { selectionMode: 'multiple' },
      [
        tag('apple', 'Apple'),
        tag('banana', 'Banana', { isDisabled: true }),
        tag('cherry', 'Cherry'),
      ],
    )
    await flush()

    const options = [...list().querySelectorAll('[role="option"]')] as HTMLElement[]
    expect(options).toHaveLength(3)

    let tabbables = options.filter((el) => el.tabIndex === 0)
    expect(tabbables).toHaveLength(1)
    expect(tabbables[0]).toBe(options[0])
    expect(options[1]?.tabIndex).toBe(-1)
    expect(options[2]?.tabIndex).toBe(-1)

    list().dispatchEvent(press('ArrowDown'))
    await flush()
    tabbables = options.filter((el) => el.tabIndex === 0)
    expect(tabbables).toHaveLength(1)
    // Banana is disabled, so the roving spotlight jumps Apple -> Cherry.
    expect(tabbables[0]).toBe(options[2])
  })

  it('moves with ArrowRight/ArrowLeft and Home/End', async () => {
    const { list } = mountGroup({}, [tag('apple', 'Apple'), tag('banana', 'Banana'), tag('cherry', 'Cherry')])
    await flush()
    const options = [...list().querySelectorAll('[role="option"]')] as HTMLElement[]

    list().dispatchEvent(press('End'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[2])

    list().dispatchEvent(press('ArrowLeft'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[1])

    list().dispatchEvent(press('Home'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[0])

    list().dispatchEvent(press('ArrowRight'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[1])
  })

  it('does type-ahead to a tag by its text', async () => {
    const { list } = mountGroup(
      { selectionMode: 'multiple' },
      [tag('apple', 'Apple'), tag('banana', 'Banana'), tag('cherry', 'Cherry')],
    )
    await flush()
    const options = [...list().querySelectorAll('[role="option"]')] as HTMLElement[]

    list().dispatchEvent(press('c'))
    await flush()
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[2])
  })

  it('selects the active tag on Enter and Space', async () => {
    const { wrapper, list } = mountGroup({}, [tag('apple', 'Apple'), tag('cherry', 'Cherry')])
    await flush()

    list().dispatchEvent(press('ArrowDown'))
    await flush()
    ;([...list().querySelectorAll('[role="option"]')][1] as HTMLElement).dispatchEvent(press('Enter'))
    await flush()
    expect(wrapper.emitted('selection-change')?.at(-1)).toEqual([['cherry']])

    ;([...list().querySelectorAll('[role="option"]')][1] as HTMLElement).dispatchEvent(press(' '))
    await flush()
    expect(wrapper.emitted('selection-change')?.at(-1)).toEqual([[]])
  })

  it('associates the listbox with the group label', async () => {
    const { wrapper } = mountGroup({ label: 'Fruit group' }, [tag('apple', 'Apple')])
    await flush()
    const list = wrapper.find('[data-slot="tag-group-list"]').element as HTMLElement
    const label = wrapper.find('[data-slot="label"]').element as HTMLElement

    expect(list.getAttribute('role')).toBe('listbox')
    expect(label.id).toBeTruthy()
    expect(list.getAttribute('aria-labelledby')).toBe(label.id)
  })

  it('omits aria-labelledby when no label is provided', async () => {
    const wrapper = mount(TagGroup, {
      attachTo: document.body,
      props: { selectionMode: 'single' },
      slots: { default: () => tag('apple', 'Apple') },
    })
    await flush()
    const list = wrapper.find('[data-slot="tag-group-list"]').element as HTMLElement
    expect(list.getAttribute('aria-labelledby')).toBeNull()
  })
})

describe('TagGroup removable tags', () => {
  interface DemoTag {
    key: string
    label: string
  }

  const removableSetup = (initial: DemoTag[], selectionMode: 'single' | 'multiple' | 'none' = 'multiple') => {
    const tags = ref(initial)
    const removed: Array<string | number> = []

    const Harness = defineComponent({
      setup() {
        return () =>
          h(
            TagGroup,
            {
              label: 'Removable',
              selectionMode,
              onRemove: (key: string | number) => {
                removed.push(key)
                tags.value = tags.value.filter((item) => item.key !== key)
              },
            },
            () =>
              tags.value.map((item) =>
                h(Tag, { value: item.key, key: item.key }, () => [
                  h('span', item.label),
                  h(TagRemoveButton),
                ]),
              ),
          )
      },
    })

    return { Harness, tags, removed }
  }

  it('labels the remove button with the tag text', async () => {
    const { Harness } = removableSetup([{ key: 'news', label: 'News' }])
    const wrapper = mount(Harness, { attachTo: document.body })
    await flush()

    const button = wrapper.find('button[data-slot="tag-remove-button"]').element as HTMLButtonElement
    expect(button.getAttribute('aria-label')).toBe('Remove News')
  })

  it('removes the focused tag on Backspace and moves focus to the next tag', async () => {
    const { Harness, tags } = removableSetup([
      { key: 'news', label: 'News' },
      { key: 'travel', label: 'Travel' },
      { key: 'gaming', label: 'Gaming' },
    ])
    const wrapper = mount(Harness, { attachTo: document.body })
    await flush()
    const list = wrapper.find('[data-slot="tag-group-list"]').element as HTMLElement

    // Spotlight News, then move to Travel.
    list.dispatchEvent(press('ArrowDown'))
    await flush()
    const travel = [...list.querySelectorAll('[role="option"]')][1] as HTMLElement
    expect(document.activeElement).toBe(travel)

    travel.dispatchEvent(press('Backspace'))
    await flush(3)

    expect(tags.value.map((item) => item.key)).toEqual(['news', 'gaming'])
    const remaining = [...list.querySelectorAll('[role="option"]')] as HTMLElement[]
    expect(remaining).toHaveLength(2)
    expect(document.activeElement).toBe(remaining[1]) // Gaming (next sibling)
  })

  it('moves focus to the previous tag when Delete removes the last tag', async () => {
    const { Harness, tags } = removableSetup([
      { key: 'news', label: 'News' },
      { key: 'travel', label: 'Travel' },
    ])
    const wrapper = mount(Harness, { attachTo: document.body })
    await flush()
    const list = wrapper.find('[data-slot="tag-group-list"]').element as HTMLElement

    list.dispatchEvent(press('End'))
    await flush()
    const travel = [...list.querySelectorAll('[role="option"]')][1] as HTMLElement
    travel.dispatchEvent(press('Delete'))
    await flush(3)

    expect(tags.value.map((item) => item.key)).toEqual(['news'])
    const remaining = [...list.querySelectorAll('[role="option"]')] as HTMLElement[]
    expect(document.activeElement).toBe(remaining[0]) // News (previous sibling)
  })

  it('is keyboard navigable even without a selection mode', async () => {
    const { Harness } = removableSetup(
      [
        { key: 'news', label: 'News' },
        { key: 'travel', label: 'Travel' },
      ],
      'none',
    )
    const wrapper = mount(Harness, { attachTo: document.body })
    await flush()
    const list = wrapper.find('[data-slot="tag-group-list"]').element as HTMLElement

    // Removable but non-selectable: react-aria keeps role=list / role=tag.
    expect(list.getAttribute('role')).toBe('list')
    const tags = [...list.querySelectorAll('[role="tag"]')] as HTMLElement[]
    expect(tags).toHaveLength(2)
    expect(tags.filter((el) => el.tabIndex === 0)).toHaveLength(1)

    list.dispatchEvent(press('ArrowRight'))
    await flush()
    expect(tags.find((el) => el.tabIndex === 0)).toBe(tags[1])
  })

  it('does not remove on Backspace when the tag is not removable', async () => {
    const { wrapper, list } = mountGroup(
      { selectionMode: 'multiple' },
      [tag('apple', 'Apple'), tag('banana', 'Banana')],
    )
    await flush()

    ;([...list().querySelectorAll('[role="option"]')][0] as HTMLElement).dispatchEvent(press('Backspace'))
    await flush()
    expect(wrapper.emitted('remove')).toBeUndefined()
    expect(list().querySelectorAll('[role="option"]')).toHaveLength(2)
  })

  it('supports a composed TagGroup.List', async () => {
    const wrapper = mount(TagGroup, {
      attachTo: document.body,
      props: { label: 'Composed', selectionMode: 'single' },
      slots: {
        default: () =>
          h(TagGroupList, () => [tag('apple', 'Apple'), tag('banana', 'Banana')]),
      },
    })
    await flush()
    const list = wrapper.find('[data-slot="tag-group-list"]').element as HTMLElement
    const label = wrapper.find('[data-slot="label"]').element as HTMLElement
    expect(list.getAttribute('aria-labelledby')).toBe(label.id)

    list.dispatchEvent(press('ArrowDown'))
    await flush()
    const options = [...list.querySelectorAll('[role="option"]')] as HTMLElement[]
    expect(options.find((el) => el.tabIndex === 0)).toBe(options[1])
  })
})
