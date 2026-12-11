import { computed, shallowRef, watch } from 'vue'

export function useUncontrolledInput<T extends string | number>(getControlledValue: () => T | undefined) {
  const controlled = computed(getControlledValue)
  const internal = shallowRef<T | ''>(controlled.value ?? '')

  watch(controlled, (value) => {
    if (value !== undefined) internal.value = value
  })

  return {
    value: computed(() => controlled.value ?? internal.value),
    remember(value: T | '') {
      if (controlled.value === undefined) internal.value = value
    },
  }
}
