<script setup lang="ts">
import { computed, h } from 'vue'
import { Chip, Pagination, Table, type TableSortDescriptor } from '@rysinal/heroui-vue'
import {
  createColumnHelper, createPaginatedRowModel, createSortedRowModel, FlexRender,
  rowPaginationFeature, rowSortingFeature, sortFn_alphanumeric, tableFeatures, useTable,
} from '@tanstack/vue-table'
import { paginatedUsers, type TableUser } from './table-data'

const pageSize = 4
const features = tableFeatures({
  rowPaginationFeature,
  rowSortingFeature,
  sortFns: { alphanumeric: sortFn_alphanumeric },
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
})
const column = createColumnHelper<typeof features, TableUser>()
const columns = column.columns([
  column.accessor('name', { header: 'Name' }),
  column.accessor('role', { header: 'Role' }),
  column.accessor('status', {
    header: 'Status',
    cell: ({ getValue }) => {
      const status = getValue()
      const color = status === 'Active' ? 'success' : status === 'Inactive' ? 'danger' : 'warning'
      return h(Chip, { color, size: 'sm', variant: 'soft' }, () => status)
    },
  }),
  column.accessor('email', { header: 'Email' }),
])
const table = useTable({
  columns,
  data: paginatedUsers,
  features,
  initialState: { pagination: { pageIndex: 0, pageSize } },
})

const sortDescriptor = computed<TableSortDescriptor | undefined>(() => {
  const first = table.atoms.sorting.get()[0]
  return first ? { column: first.id, direction: first.desc ? 'descending' : 'ascending' } : undefined
})
const pageIndex = computed(() => table.atoms.pagination.get().pageIndex)
const summary = computed(() => `${pageIndex.value * pageSize + 1} to ${Math.min((pageIndex.value + 1) * pageSize, paginatedUsers.length)} of ${paginatedUsers.length} results`)

function setSort(descriptor: TableSortDescriptor) {
  table.setSorting([{ id: String(descriptor.column), desc: descriptor.direction === 'descending' }])
}
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content :sort-descriptor="sortDescriptor" aria-label="TanStack Table example" class="min-w-[600px]" @sort-change="setSort">
        <Table.Header>
          <Table.Column
            v-for="header in table.getHeaderGroups()[0]?.headers"
            :id="header.id"
            :key="header.id"
            v-slot="{ sortDirection }"
            :allows-sorting="header.column.getCanSort()"
            :is-row-header="header.id === 'name'"
          >
            <Table.SortableColumnHeader :sort-direction="sortDirection">
              <FlexRender :header="header" />
            </Table.SortableColumnHeader>
          </Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row v-for="row in table.getRowModel().rows" :id="row.id" :key="row.id">
            <Table.Cell v-for="cell in row.getAllCells()" :key="cell.id" :is-row-header="cell.column.id === 'name'">
              <FlexRender :cell="cell" />
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
    <Table.Footer>
      <Pagination size="sm">
        <Pagination.Summary>{{ summary }}</Pagination.Summary>
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous :is-disabled="!table.getCanPreviousPage()" @press="table.previousPage()"><Pagination.PreviousIcon />Prev</Pagination.Previous>
          </Pagination.Item>
          <Pagination.Item v-for="page in table.getPageCount()" :key="page">
            <Pagination.Link :is-active="page === pageIndex + 1" @press="table.setPageIndex(page - 1)">{{ page }}</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Next :is-disabled="!table.getCanNextPage()" @press="table.nextPage()">Next<Pagination.NextIcon /></Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </Table.Footer>
  </Table>
</template>
