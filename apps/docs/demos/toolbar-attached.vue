<template>
  <Toolbar is-attached aria-label="Text formatting">
    <ToggleButtonGroup aria-label="Text style" selection-mode="multiple">
      <ToggleButton id="bold" is-icon-only aria-label="Bold"><Bold /></ToggleButton>
      <ToggleButton id="italic" is-icon-only aria-label="Italic">
        <ToggleButtonGroup.Separator /><Italic />
      </ToggleButton>
      <ToggleButton id="underline" is-icon-only aria-label="Underline">
        <ToggleButtonGroup.Separator /><Underline />
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup variant="tertiary">
      <Button is-icon-only aria-label="Copy"><Copy /></Button>
      <Button is-icon-only aria-label="Cut"><ButtonGroup.Separator /><Scissors /></Button>
    </ButtonGroup>
  </Toolbar>
</template>

<script setup lang="ts">
import { Bold, Copy, Italic, Scissors, Underline } from '@lucide/vue'
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from '@rysinal/heroui-vue'
</script>
