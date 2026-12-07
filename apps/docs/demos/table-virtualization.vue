<script setup lang="ts">
import { Table } from '@rysinal/heroui-vue'

const roles = ['Software Engineer', 'Senior Engineer', 'Staff Engineer', 'Product Manager', 'Designer', 'Data Analyst', 'QA Engineer', 'DevOps Engineer', 'Marketing Manager', 'Sales Representative']
const firstNames = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'James', 'Sophia', 'Oliver', 'Isabella', 'Lucas', 'Mia', 'Ethan', 'Charlotte', 'Mason', 'Amelia', 'Logan', 'Harper', 'Alexander', 'Ella', 'Benjamin']
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Jackson', 'White', 'Harris', 'Clark', 'Lewis', 'Robinson', 'Walker']
const users = Array.from({ length: 1000 }, (_, index) => {
  const first = firstNames[index % firstNames.length]!
  const last = lastNames[Math.floor(index / firstNames.length) % lastNames.length]!
  return {
    id: index + 1,
    name: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@acme.com`,
    role: roles[index % roles.length],
  }
})
</script>

<template>
  <Table>
    <Table.ScrollContainer aria-label="Virtualized table scroll area" class="h-[300px] overflow-auto" tabindex="0">
      <Table.Content :aria-rowcount="users.length + 1" aria-label="Virtualized table with 1000 rows" class="min-w-[700px]">
        <Table.Header class="h-[42px]">
          <Table.Column id="name" :width="160" is-row-header>Name</Table.Column>
          <Table.Column id="role" :width="220">Role</Table.Column>
          <Table.Column id="email" :width="240">Email</Table.Column>
        </Table.Header>
        <Table.VirtualBody v-slot="{ item }" :column-count="3" :items="users">
          <Table.Cell is-row-header>{{ item.name }}</Table.Cell>
          <Table.Cell>{{ item.role }}</Table.Cell>
          <Table.Cell>{{ item.email }}</Table.Cell>
        </Table.VirtualBody>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
