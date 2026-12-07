import { cloneVNode, computed, defineComponent, h, Text, type PropType } from 'vue'
import { avatarGroupVariants, type AvatarGroupVariants, type AvatarVariants } from '@rysinal/heroui-vue-styles'
import { getValidChildren, pickChildren } from '../../utils/children'
import Avatar from '../avatar/Avatar.vue'
import AvatarGroupCount from './AvatarGroupCount.vue'

export default defineComponent({
  name: 'AvatarGroup',
  props: {
    as: { type: String, default: 'div' },
    color: String as PropType<AvatarVariants['color']>,
    isGrid: Boolean,
    max: Number,
    overlap: { type: String as PropType<AvatarGroupVariants['overlap']>, default: 'clip' },
    size: { type: String as PropType<AvatarVariants['size']>, default: 'md' },
    variant: String as PropType<AvatarVariants['variant']>,
  },
  setup(props, { slots }) {
    const classes = computed(() => avatarGroupVariants({ isGrid: props.isGrid, overlap: props.overlap }).base())

    return () => {
      const [children = [], counts = []] = pickChildren(slots.default?.(), AvatarGroupCount)
      const avatars = getValidChildren(children).filter((child) => child.type !== Text)
      const visible = props.max === undefined ? avatars : avatars.slice(0, Math.max(0, props.max))
      const remaining = avatars.length - visible.length
      const defaults = { color: props.color, size: props.size, variant: props.variant }
      const list = counts.length || !remaining
        ? [...visible, ...counts]
        : [...visible, h(AvatarGroupCount, { key: 'avatar-group-count' }, () => `+${remaining}`)]

      return h(props.as, { class: classes.value, 'data-slot': 'avatar-group' }, list.map((child) => {
        if (child.type !== Avatar && child.type !== AvatarGroupCount) return child
        return cloneVNode(child, {
          color: child.props?.color ?? defaults.color,
          size: child.props?.size ?? defaults.size,
          variant: child.props?.variant ?? defaults.variant,
        })
      }))
    }
  },
})
