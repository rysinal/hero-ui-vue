<script setup lang="ts">
import { Table } from '@rysinal/heroui-vue'

const users = [
  { name: 'Kate Moore', role: 'CEO', status: 'Active' },
  { name: 'John Smith', role: 'CTO', status: 'Active' },
  { name: 'Sara Johnson', role: 'CMO', status: 'On leave' },
]
const columnStyle = 'text-xs! font-semibold! uppercase text-neutral-500! dark:text-neutral-400!'
const rowStyle = 'border-t border-border/60 transition-colors even:bg-neutral-50/50 hover:bg-neutral-100/60 dark:even:bg-neutral-900/30 dark:hover:bg-neutral-800/50'
</script>

<template>
  <Table class="w-full max-w-2xl overflow-hidden rounded-xl! border border-border/80 shadow-sm ring-1 ring-black/5 dark:ring-white/10">
    <Table.ScrollContainer>
      <Table.Content aria-label="Team members" class="min-w-[600px]">
        <Table.Header class="bg-neutral-100/80! dark:bg-neutral-800/80!">
          <Table.Column :class="columnStyle" is-row-header>Name</Table.Column>
          <Table.Column :class="columnStyle">Role</Table.Column>
          <Table.Column :class="columnStyle">Status</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row v-for="user in users" :key="user.name" :class="rowStyle">
            <Table.Cell is-row-header class="font-medium text-neutral-900! dark:text-neutral-100!">{{ user.name }}</Table.Cell>
            <Table.Cell>{{ user.role }}</Table.Cell>
            <Table.Cell>{{ user.status }}</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
