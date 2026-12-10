<template>
  <TextField aria-label="Prompt input" class="w-full max-w-sm sm:max-w-lg" full-width name="prompt">
    <InputGroup class="flex-col gap-2 rounded-3xl! py-2" full-width>
      <InputGroup.Prefix class="px-3 py-0!">
        <Button aria-label="Add context" size="sm" variant="outline"><AtSign /> Add Context</Button>
      </InputGroup.Prefix>
      <InputGroup.TextArea
        v-model="value"
        class="w-full resize-none! px-3.5! py-0!"
        placeholder="Assign tasks or ask anything..."
        :rows="5"
      />
      <InputGroup.Suffix class="w-full items-center! gap-1.5 px-3 py-0!">
        <Tooltip :delay="0">
          <Button aria-label="Attach file" is-icon-only size="sm" variant="tertiary"><Plus /></Button>
          <Tooltip.Content><p class="text-xs">Add files and more</p></Tooltip.Content>
        </Tooltip>
        <Tooltip :delay="0">
          <Button aria-label="Connect Apps" is-icon-only size="sm" variant="tertiary"><Plug /></Button>
          <Tooltip.Content><p class="text-xs">Connect apps</p></Tooltip.Content>
        </Tooltip>
        <div class="ms-auto flex items-center gap-1.5">
          <Tooltip :delay="0">
            <Button aria-label="Voice input" is-icon-only size="sm" variant="ghost"><Mic /></Button>
            <Tooltip.Content><p class="text-xs">Voice input</p></Tooltip.Content>
          </Tooltip>
          <Tooltip :delay="0">
            <Button aria-label="Send prompt" is-icon-only :is-disabled="!value.trim()" :is-pending="isSubmitting" @click="send">
              <Spinner v-if="isSubmitting" color="current" size="sm" />
              <ArrowUp v-else />
            </Button>
            <Tooltip.Content class="flex items-center gap-1">
              <p class="text-xs">Send</p>
              <Kbd class="h-4 rounded-sm px-1"><Kbd.Abbr key-value="enter" /></Kbd>
            </Tooltip.Content>
          </Tooltip>
        </div>
      </InputGroup.Suffix>
    </InputGroup>
  </TextField>
</template>

<script setup lang="ts">
import { ArrowUp, AtSign, Mic, Plug, Plus } from '@lucide/vue'
import { onBeforeUnmount, shallowRef } from 'vue'
import { Button, InputGroup, Kbd, Spinner, TextField, Tooltip } from '@rysinal/heroui-vue'

const value = shallowRef('')
const isSubmitting = shallowRef(false)
let submitTimer: ReturnType<typeof setTimeout> | undefined

function send() {
  if (!value.value.trim() || isSubmitting.value) return
  isSubmitting.value = true
  submitTimer = setTimeout(() => {
    isSubmitting.value = false
    value.value = ''
  }, 1000)
}

onBeforeUnmount(() => clearTimeout(submitTimer))
</script>
