import { computed, provide, ref, useId, watchEffect, type Ref } from 'vue'
import { SELECT_FIELD_CONTEXT_KEY, type SelectFieldContext } from './context'

type FieldPart = 'labelId' | 'descriptionId' | 'errorId'

export function provideFieldLabels(triggerId: Ref<string>) {
  provide(SELECT_FIELD_CONTEXT_KEY, {
    descriptionId: ref<string>(),
    errorId: ref<string>(),
    labelId: ref<string>(),
    triggerId,
    valueId: triggerId,
  })
}

export function useSelectFieldId<Part extends FieldPart>(
  field: Pick<SelectFieldContext, Part> | null,
  part: Part,
  explicitId: () => string | undefined,
  linked = () => true,
) {
  const generated = useId()
  const id = computed(() => explicitId() ?? (field ? `heroui-select-${part}-${generated}` : undefined))

  if (field) {
    watchEffect((cleanup) => {
      if (!linked()) return
      const current = id.value
      field[part].value = current
      cleanup(() => {
        if (field[part].value === current) field[part].value = undefined
      })
    }, { flush: 'sync' })
  }

  return id
}
