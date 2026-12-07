<template>
  <Table>
    <Table.ResizableContainer>
      <Table.Content aria-label="Table with resizable columns" class="min-w-[700px]">
        <Table.Header>
          <Table.Column :width="160" :min-width="160" is-row-header>
            Name
            <Table.ColumnResizer aria-label="Resize Name column" />
          </Table.Column>
          <Table.Column :width="220" :min-width="220">
            Role
            <Table.ColumnResizer aria-label="Resize Role column" />
          </Table.Column>
          <Table.Column :width="100" :min-width="100">
            Status
            <Table.ColumnResizer aria-label="Resize Status column" />
          </Table.Column>
          <Table.Column :width="200" :min-width="200">Email</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row v-for="user in users.slice(0, 5)" :key="user.id">
            <Table.Cell is-row-header>{{ user.name }}</Table.Cell>
            <Table.Cell>{{ user.role }}</Table.Cell>
            <Table.Cell>
              <Chip :color="statusColor(user.status)" size="sm" variant="soft">{{ user.status }}</Chip>
            </Table.Cell>
            <Table.Cell>{{ user.email }}</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Content>
    </Table.ResizableContainer>
  </Table>
</template>

<script setup lang="ts">
import { Chip, Table } from '@rysinal/heroui-vue'
import { users } from './table-data'

const statusColor = (status: string) => status === 'Active' ? 'success' : status === 'Inactive' ? 'danger' : 'warning'
</script>
