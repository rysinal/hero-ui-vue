<template>
  <ComboBox class="w-[256px] max-w-full">
    <Label>User</Label>
    <ComboBox.InputGroup>
      <Input placeholder="Search users..." />
      <ComboBox.Trigger />
    </ComboBox.InputGroup>
    <ComboBox.Popover>
      <ListBox>
        <ListBoxItem v-for="user in users" :key="user.id" :text-value="user.name" :value="user.id">
          <Avatar size="sm">
            <Avatar.Image :src="user.avatarUrl" />
            <Avatar.Fallback>{{ user.fallback }}</Avatar.Fallback>
          </Avatar>
          <div class="flex flex-col">
            <Label>{{ user.name }}</Label>
            <Description>{{ user.email }}</Description>
          </div>
          <ListBoxItemIndicator />
        </ListBoxItem>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
</template>

<script setup lang="ts">
import { Avatar, ComboBox, Description, Input, Label, ListBox, ListBoxItem, ListBoxItemIndicator } from '@rysinal/heroui-vue'
import { users } from './select-data'
</script>
