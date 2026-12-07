<template>
  <div class="w-full max-w-sm">
    <Disclosure v-model:expanded="expanded">
      <Disclosure.Heading>
        <Disclosure.Trigger
          :as="Button"
          class="w-full justify-between rounded-xl! border! border-border/70! bg-linear-to-b from-neutral-50/90 to-white px-4! py-3! font-medium text-foreground! shadow-sm! ring-1 ring-black/5 hover:bg-muted/30! dark:from-neutral-900/80 dark:to-neutral-900 dark:ring-white/10"
          variant="ghost"
        >
          <span class="flex items-center gap-2"><ShoppingBag class="size-4 text-muted" />Shipping details</span>
          <Disclosure.Indicator class="text-muted!" />
        </Disclosure.Trigger>
      </Disclosure.Heading>
      <Disclosure.Content>
        <Disclosure.Body class="mt-2 rounded-xl border border-border/70 bg-surface/50 p-4! text-sm leading-relaxed text-muted dark:bg-neutral-900/50">
          Orders ship within 2 business days. Standard delivery takes 3&ndash;5 days; express is available at checkout.
        </Disclosure.Body>
      </Disclosure.Content>
    </Disclosure>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ShoppingBag } from '@lucide/vue'
import { Button, Disclosure } from '@rysinal/heroui-vue'

const expanded = ref(false)
</script>
