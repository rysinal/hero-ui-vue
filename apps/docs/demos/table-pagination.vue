<script setup lang="ts">
import { computed, ref } from 'vue'
import { Pagination, Table } from '@rysinal/heroui-vue'
import { columns, paginatedUsers } from './table-data'

const pageSize = 4
const page = ref(1)
const total = Math.ceil(paginatedUsers.length / pageSize)
const start = computed(() => (page.value - 1) * pageSize)
const end = computed(() => Math.min(start.value + pageSize, paginatedUsers.length))
const rows = computed(() => paginatedUsers.slice(start.value, end.value))
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="Table with pagination" class="min-w-[600px]">
        <Table.Header>
          <Table.Column v-for="column in columns" :key="column.id" :is-row-header="column.id === 'name'">
            {{ column.name }}
          </Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row v-for="user in rows" :key="user.id">
            <Table.Cell v-for="column in columns" :key="column.id" :is-row-header="column.id === 'name'">
              {{ user[column.id] }}
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
    <Table.Footer>
      <Pagination size="sm">
        <Pagination.Summary>{{ start + 1 }} to {{ end }} of {{ paginatedUsers.length }} results</Pagination.Summary>
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous :is-disabled="page === 1" @press="page--"><Pagination.PreviousIcon />Prev</Pagination.Previous>
          </Pagination.Item>
          <Pagination.Item v-for="index in total" :key="index">
            <Pagination.Link :is-active="page === index" @press="page = index">{{ index }}</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Next :is-disabled="page === total" @press="page++">Next<Pagination.NextIcon /></Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </Table.Footer>
  </Table>
</template>
