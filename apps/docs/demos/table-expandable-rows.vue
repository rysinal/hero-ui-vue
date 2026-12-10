<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="Expandable rows" class="min-w-[600px]">
        <Table.Header>
          <Table.Column is-row-header>Name</Table.Column>
          <Table.Column>Role</Table.Column>
          <Table.Column>Status</Table.Column>
        </Table.Header>
        <Table.Body>
          <template v-for="user in users.slice(0, 4)" :key="user.id">
            <Table.Row class="cursor-pointer" @click="toggle(user.id)">
              <Table.Cell>
                <button
                  :aria-controls="`table-row-detail-${user.id}`"
                  :aria-expanded="expanded.includes(user.id)"
                  class="inline-flex items-center gap-2 text-left"
                  type="button"
                  @click.stop="toggle(user.id)"
                >
                  <ChevronRight :class="expanded.includes(user.id) ? 'rotate-90' : ''" aria-hidden="true" class="size-4" />
                  {{ user.name }}
                </button>
              </Table.Cell>
              <Table.Cell>{{ user.role }}</Table.Cell>
              <Table.Cell>{{ user.status }}</Table.Cell>
            </Table.Row>
            <Table.Row v-show="expanded.includes(user.id)" :aria-hidden="!expanded.includes(user.id)">
              <Table.Cell :colspan="3">
                <div :id="`table-row-detail-${user.id}`" class="py-2 text-sm text-muted">
                  {{ user.name }} can be reached at {{ user.email }}.
                </div>
              </Table.Cell>
            </Table.Row>
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ChevronRight } from '@lucide/vue'
import { Table } from '@rysinal/heroui-vue'
import { users } from './table-data'

const expanded = ref<number[]>([])

const toggle = (id: number) => {
  expanded.value = expanded.value.includes(id)
    ? expanded.value.filter((item) => item !== id)
    : [...expanded.value, id]
}
</script>
