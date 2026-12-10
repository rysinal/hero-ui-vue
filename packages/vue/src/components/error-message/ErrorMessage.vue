<script setup lang="ts">
import { computed, inject } from 'vue'
import { errorMessageVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'
import { useSelectFieldId } from '../select/useSelectFieldId'
import { TAG_GROUP_CONTEXT_KEY } from '../tag-group/context'

interface ErrorMessageProps {
  class?: string
  id?: string
}

const props = defineProps<ErrorMessageProps>()
const errorMessageClass = computed(() => composeTwClasses(props.class, errorMessageVariants()))
const id = useSelectFieldId(inject(TAG_GROUP_CONTEXT_KEY, null), 'errorId', () => props.id)
</script>

<template>
  <div :id="id" slot="errorMessage" :class="errorMessageClass" aria-live="polite" data-slot="error-message">
    <slot />
  </div>
</template>
