import { nextTick, watch, type Ref } from 'vue'

interface NativeToggleOptions {
  input: Readonly<Ref<HTMLInputElement | null>>
  state: () => { isSelected: boolean; isDisabled: boolean; isReadOnly: boolean; isIndeterminate?: boolean }
  commit: (checked: boolean) => void
  reset: () => void
}

export function useNativeToggleInput({ input, state, commit, reset }: NativeToggleOptions) {
  function syncInput() {
    if (!input.value) return
    input.value.checked = state().isSelected
    input.value.indeterminate = state().isIndeterminate ?? false
  }

  function onChange(event: Event) {
    if (state().isDisabled || state().isReadOnly) return
    commit((event.currentTarget as HTMLInputElement).checked)
    // A controlled parent can keep its old value after native activation.
    void nextTick(syncInput)
  }

  function onClick(event: MouseEvent) {
    if (state().isReadOnly) event.preventDefault()
  }

  watch(() => input.value?.form, (form, _, cleanup) => {
    if (!form) return
    const onReset = () => {
      reset()
      void nextTick(syncInput)
    }
    form.addEventListener('reset', onReset)
    cleanup(() => form.removeEventListener('reset', onReset))
  })

  return { onChange, onClick }
}
