import { computed, shallowRef, watch, type ComputedRef } from 'vue'
import type { DateSegment, DateSegmentType } from './context'

interface SegmentDraftOptions<T> {
  value: ComputedRef<T | null>
  buildSegments: (value: T | null) => DateSegment[]
  baseline: () => T
  commit: (value: T | null) => void
}

export function useSegmentDraft<T>(options: SegmentDraftOptions<T>) {
  const draft = shallowRef<{ value: T; filled: Set<DateSegmentType> }>()
  const placeholders = computed(() => options.buildSegments(null))
  const segments = computed(() => {
    const current = draft.value
    if (!current) return options.buildSegments(options.value.value)
    return options.buildSegments(current.value).map((segment) => {
      if (!segment.isEditable || current.filled.has(segment.type)) return segment
      const placeholder = placeholders.value.find((part) => part.type === segment.type)
      return { ...segment, value: undefined, isPlaceholder: true, text: placeholder?.text ?? segment.text }
    })
  })

  watch(options.value, (value) => {
    if (value !== null) draft.value = undefined
  })

  const getFilled = () => new Set(
    draft.value?.filled ?? segments.value.filter((part) => part.isEditable && !part.isPlaceholder).map((part) => part.type),
  )

  const edit = (type: DateSegmentType, apply: (value: T) => T) => {
    const filled = getFilled()
    filled.add(type)
    const next = apply(draft.value?.value ?? options.value.value ?? options.baseline())
    if (placeholders.value.every((part) => !part.isEditable || filled.has(part.type))) {
      draft.value = undefined
      options.commit(next)
    } else {
      draft.value = { value: next, filled }
    }
  }

  const clear = (type: DateSegmentType) => {
    const filled = getFilled()
    if (!filled.delete(type)) return
    const previous = draft.value?.value ?? options.value.value
    draft.value = previous !== null && filled.size > 0 ? { value: previous, filled } : undefined
    // 已清掉一段就不能继续提交上一个完整日期或时间。
    if (options.value.value !== null) options.commit(null)
  }

  return { segments, edit, clear }
}
