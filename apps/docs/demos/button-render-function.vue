<template>
  <Button :as="PressTarget">Press me</Button>
</template>

<script setup lang="ts">
import { defineComponent, h } from 'vue'
import { Button } from '@rysinal/heroui-vue'

const PressTarget = defineComponent({
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h('button', {
      ...attrs,
      'data-custom': attrs['data-pressed'] === 'true' ? 'pressed' : 'bar',
    }, slots.default?.())
  },
})
</script>
