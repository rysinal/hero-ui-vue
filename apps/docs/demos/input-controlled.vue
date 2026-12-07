<template>
  <div class="flex w-80 max-w-full flex-col gap-2">
    <Input v-model="domain" aria-label="Domain" placeholder="domain" />
    <span class="break-all px-1 text-sm text-muted">https://{{ domain || 'your-domain' }}</span>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Input } from '@rysinal/heroui-vue'

const domain = ref('heroui.com')
</script>
