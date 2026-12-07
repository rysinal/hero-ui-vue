<template>
  <div class="flex w-full flex-col items-center gap-10 px-4 py-8">
    <CheckboxGroup class="w-full min-w-0" name="notification-preferences">
      <Label>Notification preferences</Label>
      <Description>Choose how you want to receive updates</Description>

      <div class="flex flex-col gap-2">
        <Checkbox
          v-for="addon in addOns"
          :key="addon.value"
          :value="addon.value"
          variant="secondary"
        >
          <Checkbox.Content class="group relative flex w-full items-start justify-start gap-4 rounded-3xl bg-surface px-5 py-4 pe-11 transition-all data-[selected=true]:bg-accent/10">
            <Checkbox.Control class="absolute end-4 top-3 size-5 rounded-full before:rounded-full">
              <Checkbox.Indicator />
            </Checkbox.Control>
            <component :is="addon.icon" aria-hidden="true" class="size-5 shrink-0 text-accent-soft-foreground" />
            <div class="flex min-w-0 flex-col gap-1">
              <span>{{ addon.title }}</span>
              <Description>{{ addon.description }}</Description>
            </div>
          </Checkbox.Content>
        </Checkbox>
      </div>
    </CheckboxGroup>
  </div>
</template>

<script setup lang="ts">
import { h } from 'vue'
import { Checkbox, CheckboxGroup, Description, Label } from '@rysinal/heroui-vue'

const iconAttrs = {
  fill: 'none',
  viewBox: '0 0 24 24',
  stroke: 'currentColor',
  'stroke-width': 2.2,
}

const MailIcon = () =>
  h('svg', iconAttrs, [
    h('path', {
      d: 'M4 7.5h16v9H4z',
      'stroke-linejoin': 'round',
    }),
    h('path', {
      d: 'm5 8 7 5 7-5',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }),
  ])

const ChatIcon = () =>
  h('svg', iconAttrs, [
    h('path', {
      d: 'M5 6.5h14v8H9l-4 3v-11Z',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }),
  ])

const BellIcon = () =>
  h('svg', iconAttrs, [
    h('path', {
      d: 'M8 17h8M10 20h4M6.5 15.5h11l-1.2-2V10a4.3 4.3 0 0 0-8.6 0v3.5l-1.2 2Z',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }),
  ])

const addOns = [
  {
    description: 'Receive updates via email',
    icon: MailIcon,
    title: 'Email Notifications',
    value: 'email',
  },
  {
    description: 'Get instant SMS notifications',
    icon: ChatIcon,
    title: 'SMS Alerts',
    value: 'sms',
  },
  {
    description: 'Browser and mobile push alerts',
    icon: BellIcon,
    title: 'Push Notifications',
    value: 'push',
  },
]
</script>
