<template>
  <ListBox aria-label="Assignee" class="w-56! max-w-full rounded-xl! border border-border/80 bg-surface p-1! shadow-sm" selection-mode="single">
    <ListBox.Item
      v-for="person in people"
      :key="person.name"
      :value="person.name"
      :text-value="person.name"
      class="rounded-lg! data-[focused=true]:bg-accent/10! data-[selected=true]:bg-accent/5!"
    >
      <Avatar size="sm">
        <Avatar.Image :alt="person.name" :src="person.avatar" />
        <Avatar.Fallback>{{ person.name[0] }}</Avatar.Fallback>
      </Avatar>
      <div class="flex flex-col">
        <Label>{{ person.name }}</Label>
        <Description>{{ person.email }}</Description>
      </div>
      <ListBox.ItemIndicator />
    </ListBox.Item>
  </ListBox>
</template>

<script setup lang="ts">
import { Avatar, Description, Label, ListBox } from '@rysinal/heroui-vue'

const people = [
  { name: 'Bob', email: 'bob@heroui.com', avatar: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg' },
  { name: 'Fred', email: 'fred@heroui.com', avatar: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg' },
]
</script>
