<template>
  <Tabs class="w-full max-w-lg" default-value="account" orientation="vertical" variant="secondary">
    <Tabs.ListContainer>
      <Tabs.List aria-label="Vertical tabs">
        <Tabs.Tab value="account">
          Account
          <Tabs.Indicator />
        </Tabs.Tab>
        <Tabs.Tab value="security">
          Security
          <Tabs.Indicator />
        </Tabs.Tab>
        <Tabs.Tab value="notifications">
          Notifications
          <Tabs.Indicator />
        </Tabs.Tab>
        <Tabs.Tab value="billing">
          Billing
          <Tabs.Indicator />
        </Tabs.Tab>
      </Tabs.List>
    </Tabs.ListContainer>
    <Tabs.Panel v-for="panel in panels" :key="panel.id" :value="panel.id" class="min-w-0 px-4!">
      <h3 class="mb-2 font-semibold">{{ panel.title }}</h3>
      <p class="text-sm text-muted">{{ panel.description }}</p>
    </Tabs.Panel>
  </Tabs>
</template>

<script setup lang="ts">
import { Tabs } from '@rysinal/heroui-vue'

const panels = [
  { id: 'account', title: 'Account Settings', description: 'Manage your account information and preferences.' },
  { id: 'security', title: 'Security Settings', description: 'Configure two-factor authentication and password settings.' },
  { id: 'notifications', title: 'Notification Preferences', description: 'Choose how and when you want to receive notifications.' },
  { id: 'billing', title: 'Billing Information', description: 'View and manage your subscription and payment methods.' },
]
</script>
