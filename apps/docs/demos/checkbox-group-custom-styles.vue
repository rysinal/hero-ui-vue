<template>
  <CheckboxGroup class="gap-3 **:data-[slot=checkbox]:mt-0" :default-value="['email']" name="notification-channels">
    <Label>Notification channels</Label>
    <Description>Choose how we should reach you for account updates.</Description>
    <Checkbox v-for="item in channels" :key="item.value" :value="item.value">
      <Checkbox.Content>
        <Checkbox.Control class="bg-success-soft before:bg-success">
          <Checkbox.Indicator class="**:data-[slot=checkbox-default-indicator--checkmark]:text-success-foreground" />
        </Checkbox.Control>
        {{ item.label }}
      </Checkbox.Content>
    </Checkbox>
  </CheckboxGroup>
</template>

<script setup lang="ts">
import { Checkbox, CheckboxGroup, Description, Label } from '@rysinal/heroui-vue'

const channels = [
  { label: 'Email', value: 'email' },
  { label: 'SMS', value: 'sms' },
  { label: 'Push', value: 'push' },
]
</script>
