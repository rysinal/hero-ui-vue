<template>
  <div class="space-y-3">
    <p class="text-sm">
      Press
      <Kbd><Kbd.Abbr key-value="enter" /></Kbd>
      to confirm or
      <Kbd><Kbd.Abbr key-value="escape" /></Kbd>
      to cancel.
    </p>
    <p class="text-sm">
      Use
      <Kbd><Kbd.Abbr key-value="tab" /></Kbd>
      to navigate between form fields and
      <Kbd><Kbd.Abbr key-value="shift" /><Kbd.Abbr key-value="tab" /></Kbd>
      to go back.
    </p>
    <p class="text-sm">
      Hold
      <Kbd><Kbd.Abbr key-value="space" /></Kbd>
      to temporarily enable panning mode.
    </p>
  </div>
</template>

<script setup lang="ts">
import { Kbd } from '@rysinal/heroui-vue'
</script>
