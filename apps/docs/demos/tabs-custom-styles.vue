<template>
  <Tabs class="w-full max-w-sm" default-value="monthly">
    <Tabs.ListContainer class="rounded-none! bg-transparent!">
      <Tabs.List aria-label="Billing cycle" :class="listClass">
        <Tabs.Tab value="monthly">
          Monthly
          <Tabs.Indicator />
        </Tabs.Tab>
        <Tabs.Tab value="yearly">
          Yearly
          <Tabs.Indicator />
        </Tabs.Tab>
      </Tabs.List>
    </Tabs.ListContainer>
    <Tabs.Panel class="pt-3 text-sm text-muted" value="monthly">Billed monthly, cancel anytime.</Tabs.Panel>
    <Tabs.Panel class="pt-3 text-sm text-muted" value="yearly">Save 20% with annual billing.</Tabs.Panel>
  </Tabs>
</template>

<script setup lang="ts">
import { Tabs } from '@rysinal/heroui-vue'

const listClass = [
  'rounded-xl! border border-accent/10 bg-accent-soft/30! p-1!',
  '**:data-[slot=tabs-tab]:rounded-lg! **:data-[slot=tabs-tab]:bg-transparent! **:data-[slot=tabs-tab]:text-muted!',
  '**:data-[slot=tabs-tab]:opacity-100! **:data-[slot=tabs-tab]:transition-colors! **:data-[slot=tabs-tab]:shadow-none!',
  '**:data-[slot=tabs-tab]:data-[hovered=true]:not-data-[selected=true]:bg-accent-soft!',
  '**:data-[slot=tabs-tab]:data-[hovered=true]:not-data-[selected=true]:text-accent-soft-foreground!',
  '**:data-[slot=tabs-tab]:data-[pressed=true]:not-data-[selected=true]:bg-accent-soft-hover!',
  '**:data-[slot=tabs-tab]:data-[focus-visible=true]:ring-2 **:data-[slot=tabs-tab]:data-[focus-visible=true]:ring-accent/15',
  '**:data-[slot=tabs-tab]:data-[selected=true]:font-medium! **:data-[slot=tabs-tab]:data-[selected=true]:text-accent-foreground!',
  '**:data-[slot=tabs-indicator]:rounded-lg! **:data-[slot=tabs-indicator]:bg-accent! **:data-[slot=tabs-indicator]:shadow-none!',
].join(' ')
</script>
