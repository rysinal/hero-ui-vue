<template>
  <div class="flex w-96 max-w-full flex-col gap-2">
    <Textarea v-model="announcement" aria-describedby="textarea-controlled-description" aria-label="Announcement" placeholder="Compose an announcement..." />
    <Description id="textarea-controlled-description">Characters: {{ announcement.length }} / 280</Description>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Description, Textarea } from '@rysinal/heroui-vue'

const announcement = ref('')
</script>
