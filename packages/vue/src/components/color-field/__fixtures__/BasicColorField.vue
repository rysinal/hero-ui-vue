<script setup lang="ts">
import { shallowRef } from 'vue'
import { Label } from '../../label'
import { parseColor, type Color, type ColorChannel } from '../../../utils'
import { ColorField } from '../index'

const props = defineProps<{ channel?: ColorChannel, isInvalid?: boolean, isReadOnly?: boolean }>()
const color = shallowRef<Color | null>(parseColor('#0485F7'))
</script>

<template>
  <ColorField v-model="color" :channel="props.channel" :is-invalid="props.isInvalid" :is-read-only="props.isReadOnly" name="color">
    <Label>Color</Label>
    <ColorField.Group>
      <ColorField.Input />
    </ColorField.Group>
  </ColorField>
</template>
