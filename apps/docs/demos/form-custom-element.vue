<script setup lang="ts">
import { Check } from '@lucide/vue'
import FormExample from './form-basic.vue'
</script>

<template>
  <FormExample data-custom="foo">
    <template #submit-icon><Check class="size-4" /></template>
  </FormExample>
</template>
