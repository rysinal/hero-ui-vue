<template>
  <Table>
    <Table.ScrollContainer class="h-[280px] overflow-y-auto">
      <Table.Content aria-label="Async loading table" class="min-w-[600px]">
        <Table.Header class="sticky top-0 z-10 bg-surface-secondary">
          <Table.Column v-for="column in columns" :id="column.id" :key="column.id" :is-row-header="column.id === 'name'">
            {{ column.name }}
          </Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row v-for="user in rows" :id="user.id" :key="user.id">
            <Table.Cell class="text-left font-normal" is-row-header>{{ user.name }}</Table.Cell>
            <Table.Cell>{{ user.role }}</Table.Cell>
            <Table.Cell>
              <Chip :color="statusColors[user.status]" size="sm" variant="soft">{{ user.status }}</Chip>
            </Table.Cell>
            <Table.Cell>{{ user.email }}</Table.Cell>
          </Table.Row>
          <Table.LoadMore v-if="rows.length < allUsers.length" :colspan="4" :is-loading="isLoading" :on-load-more="loadMore">
            <Table.LoadMoreContent>
              <Spinner size="md" />
            </Table.LoadMoreContent>
          </Table.LoadMore>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { Chip, Spinner, Table } from '@rysinal/heroui-vue'
import { columns, paginatedUsers, type TableUser } from './table-data'

const allUsers: TableUser[] = [
  ...paginatedUsers,
  { email: 'sophia@acme.com', id: 9, name: 'Sophia Anderson', role: 'QA Engineer', status: 'On Leave' },
  { email: 'liam@acme.com', id: 10, name: 'Liam Thomas', role: 'DevOps Engineer', status: 'Active' },
  { email: 'lucas@acme.com', id: 11, name: 'Lucas Martinez', role: 'Product Manager', status: 'Active' },
  { email: 'emma@acme.com', id: 12, name: 'Emma Johnson', role: 'Frontend Engineer', status: 'Active' },
  { email: 'noah@acme.com', id: 13, name: 'Noah Davis', role: 'Backend Engineer', status: 'Active' },
  { email: 'ava@acme.com', id: 14, name: 'Ava Wilson', role: 'Lead Designer', status: 'Active' },
  { email: 'oliver@acme.com', id: 15, name: 'Oliver Martinez', role: 'Frontend Engineer', status: 'Active' },
  { email: 'isabella@acme.com', id: 16, name: 'Isabella Johnson', role: 'Backend Engineer', status: 'Active' },
  { email: 'mia@acme.com', id: 17, name: 'Mia Davis', role: 'Lead Designer', status: 'Active' },
  { email: 'william@acme.com', id: 18, name: 'William Wilson', role: 'Frontend Engineer', status: 'Active' },
]
const statusColors: Record<string, 'success' | 'danger' | 'warning'> = { Active: 'success', Inactive: 'danger', 'On Leave': 'warning' }
const pageSize = 6
const rows = ref(allUsers.slice(0, pageSize))
const isLoading = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
onBeforeUnmount(() => clearTimeout(timer))

const loadMore = () => {
  if (isLoading.value || rows.value.length >= allUsers.length) return
  isLoading.value = true
  timer = setTimeout(() => {
    rows.value = allUsers.slice(0, rows.value.length + pageSize)
    isLoading.value = false
  }, 1500)
}
</script>
