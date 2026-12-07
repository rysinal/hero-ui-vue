<script setup lang="ts">
import { ToggleButton } from '@rysinal/heroui-vue'
import HeartIcon from './toggle-button-heart-icon.vue'
</script>

<template>
  <div class="w-full max-w-xs">
    <ToggleButton full-width>
      <HeartIcon />
      Like
    </ToggleButton>
  </div>
</template>
