<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content v-model:sort-descriptor="sort" aria-label="Sortable table" class="min-w-[600px]">
        <Table.Header>
          <Table.Column
            v-slot="{ sortDirection }"
            v-for="column in columns"
            :id="column.id"
            :key="column.id"
            :is-row-header="column.id === 'name'"
            allows-sorting
          >
            <Table.SortableColumnHeader :sort-direction="sortDirection">{{ column.name }}</Table.SortableColumnHeader>
          </Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row v-for="user in sorted" :key="user.id">
            <Table.Cell is-row-header>{{ user.name }}</Table.Cell>
            <Table.Cell>{{ user.role }}</Table.Cell>
            <Table.Cell>{{ user.status }}</Table.Cell>
            <Table.Cell>{{ user.email }}</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Table, type TableSortDescriptor } from '@rysinal/heroui-vue'
import { columns, users, type TableUser } from './table-data'

const sort = ref<TableSortDescriptor>({ column: 'name', direction: 'ascending' })
const rows = users.slice(0, 5)

const sorted = computed(() => {
  const key = sort.value.column as keyof TableUser
  const result = [...rows].sort((a, b) => String(a[key]).localeCompare(String(b[key])))
  return sort.value.direction === 'descending' ? result.reverse() : result
})
</script>
