<template>
  <div class="flex flex-col gap-3">
    <Table>
      <Table.ScrollContainer>
        <Table.Content
          v-model:selected-keys="selectedKeys"
          aria-label="Table with selection"
          class="min-w-[600px]"
          selection-mode="multiple"
        >
          <Table.Header>
            <Table.Column class="pe-0">
              <Checkbox :checked="selectAllState" aria-label="Select all" @change="toggleAll">
                <Checkbox.Content><Checkbox.Control><Checkbox.Indicator /></Checkbox.Control></Checkbox.Content>
              </Checkbox>
            </Table.Column>
            <Table.Column v-for="column in columns" :key="column.id" :is-row-header="column.id === 'name'">
              {{ column.name }}
            </Table.Column>
          </Table.Header>
          <Table.Body>
            <Table.Row v-for="user in visibleUsers" :id="user.id" :key="user.id">
              <Table.Cell class="pe-0">
                <Checkbox :aria-label="`Select ${user.name}`" :is-selected="selectedKeys.includes(user.id)" variant="secondary" @change="toggleRow(user.id, $event)">
                  <Checkbox.Content><Checkbox.Control><Checkbox.Indicator /></Checkbox.Control></Checkbox.Content>
                </Checkbox>
              </Table.Cell>
              <Table.Cell class="text-left font-normal" is-row-header>{{ user.name }}</Table.Cell>
              <Table.Cell>{{ user.role }}</Table.Cell>
              <Table.Cell>{{ user.status }}</Table.Cell>
              <Table.Cell>{{ user.email }}</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
    <p class="text-sm text-muted">
      Selected: <span class="font-medium">{{ selectAllState === true ? 'All' : selectedKeys.join(', ') || 'None' }}</span>
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Checkbox, Table, type TableKey } from '@rysinal/heroui-vue'
import { columns, users } from './table-data'

const selectedKeys = ref<TableKey[]>([])
const visibleUsers = users.slice(0, 4)
const selectAllState = computed(() => selectedKeys.value.length === visibleUsers.length ? true
  : selectedKeys.value.length ? 'indeterminate' : false)
const toggleAll = (checked: boolean) => { selectedKeys.value = checked ? visibleUsers.map((user) => user.id) : [] }
const toggleRow = (id: TableKey, checked: boolean) => {
  selectedKeys.value = checked ? [...selectedKeys.value, id] : selectedKeys.value.filter((key) => key !== id)
}
</script>
