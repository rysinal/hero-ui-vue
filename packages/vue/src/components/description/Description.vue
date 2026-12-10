<script setup lang="ts">
import { computed, inject } from 'vue'
import { descriptionVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'
import { useMenuSlotId } from '../menu/slotIds'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import { useSelectFieldId } from '../select/useSelectFieldId'
import { TAG_GROUP_CONTEXT_KEY } from '../tag-group/context'

interface DescriptionProps {
  class?: string
  id?: string
}

const props = defineProps<DescriptionProps>()
const tagGroup = inject(TAG_GROUP_CONTEXT_KEY, null)
const fieldId = useSelectFieldId(tagGroup ?? inject(SELECT_FIELD_CONTEXT_KEY, null), 'descriptionId', () => props.id)
const id = useMenuSlotId('description', () => fieldId.value)

const descriptionClass = computed(() => {
  const styles = descriptionVariants()
  return composeTwClasses(props.class, styles)
})
</script>

<template>
  <div :id="id" :class="descriptionClass" data-slot="description">
    <slot />
  </div>
</template>
