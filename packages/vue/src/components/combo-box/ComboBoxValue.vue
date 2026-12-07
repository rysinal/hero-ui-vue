<script setup lang="ts">
import { computed, inject, onMounted, shallowRef } from 'vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { SELECT_CONTEXT_KEY } from '../select/context'
import { COMBO_BOX_CONTEXT_KEY } from './context'

const props = defineProps<{ class?: string, locale?: string, placeholder?: string }>()
const combo = inject(COMBO_BOX_CONTEXT_KEY, null)
const selection = inject(SELECT_CONTEXT_KEY, null)
const selectedItems = computed(() => selection?.selectedItems.value ?? [])
const isPlaceholder = computed(() => selectedItems.value.length === 0)
const valueClass = computed(() => composeTwClasses(props.class, combo?.slots.value.value()))
const language = shallowRef('en')
onMounted(() => { language.value = navigator.language || 'en' })
const defaultChildren = computed(() => isPlaceholder.value ? props.placeholder ?? '' :
  new Intl.ListFormat(props.locale ?? language.value, { type: 'conjunction' }).format(selectedItems.value.map((item) => item.textValue)))
</script>

<template>
  <span :class="valueClass" :data-placeholder="dataAttr(isPlaceholder)" data-slot="combo-box-value">
    <slot :default-children="defaultChildren" :is-placeholder="isPlaceholder" :selected-items="selectedItems">{{ defaultChildren }}</slot>
  </span>
</template>
