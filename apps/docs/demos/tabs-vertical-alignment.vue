<script setup lang="ts">
import { Tabs } from '@rysinal/heroui-vue'

const tabs = [
  { id: 'general', label: 'General', description: 'Manage your account information and preferences.' },
  { id: 'billing', label: 'Subscription & Billing', description: 'View and manage your plan and payment methods.' },
  { id: 'appearance', label: 'Appearance', description: 'Choose a theme and adjust the interface density.' },
  { id: 'notifications', label: 'Notifications', description: 'Choose how and when you want to receive notifications.' },
  { id: 'privacy', label: 'Privacy', description: 'Control what you share and who can see your activity.' },
]
</script>

<template>
  <Tabs align="start" class="w-full max-w-lg" orientation="vertical" variant="secondary">
    <Tabs.ListContainer>
      <Tabs.List aria-label="Settings">
        <Tabs.Tab v-for="tab in tabs" :key="tab.id" :value="tab.id">
          {{ tab.label }}<Tabs.Indicator />
        </Tabs.Tab>
      </Tabs.List>
    </Tabs.ListContainer>
    <Tabs.Panel v-for="tab in tabs" :key="tab.id" :value="tab.id" class="min-w-0 px-4!">
      <h3 class="mb-2 font-semibold">{{ tab.label }}</h3>
      <p class="text-sm text-muted">{{ tab.description }}</p>
    </Tabs.Panel>
  </Tabs>
</template>
