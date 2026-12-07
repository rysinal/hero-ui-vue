<script setup lang="ts">
import { ToggleButton } from '@rysinal/heroui-vue'
import HeartIcon from './toggle-button-heart-icon.vue'
</script>

<template>
  <ToggleButton class="gap-2 rounded-full! border! border-[color:color-mix(in_oklab,var(--color-border)_80%,transparent)]! bg-[var(--color-surface)]! px-4! text-[color:var(--color-foreground)]! shadow-sm data-[selected=true]:border-[color:color-mix(in_oklab,var(--color-accent)_30%,transparent)]! data-[selected=true]:bg-[var(--color-accent-soft)]! data-[selected=true]:text-[color:var(--color-accent-soft-foreground)]! [&_svg]:text-[color:var(--color-muted)] data-[selected=true]:[&_svg]:text-[color:var(--color-accent)]">
    <HeartIcon />
    Save article
  </ToggleButton>
</template>
