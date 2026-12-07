<template>
  <ToggleButtonGroup v-bind="$attrs" selection-mode="multiple">
    <ToggleButton id="bold" aria-label="Bold" is-icon-only><Bold :size="16" /></ToggleButton>
    <ToggleButton id="italic" aria-label="Italic" is-icon-only><ToggleButtonGroup.Separator /><Italic :size="16" /></ToggleButton>
    <ToggleButton id="underline" aria-label="Underline" is-icon-only><ToggleButtonGroup.Separator /><Underline :size="16" /></ToggleButton>
    <ToggleButton id="strikethrough" aria-label="Strikethrough" is-icon-only><ToggleButtonGroup.Separator /><Strikethrough :size="16" /></ToggleButton>
  </ToggleButtonGroup>
</template>

<script setup>
import { Bold, Italic, Strikethrough, Underline } from '@lucide/vue'
import { ToggleButton, ToggleButtonGroup } from '@rysinal/heroui-vue'
</script>
