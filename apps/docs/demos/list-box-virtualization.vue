<template>
  <ListBox aria-label="Virtualized list with 1000 items" class="demo-list-box-virtualized" selection-mode="none">
    <ListBox.VirtualRows :items="users" :row-height="50">
      <template #default="{ item }">
        <div class="demo-list-box-user">
          <Label>{{ item.textValue }}</Label>
          <Description>{{ item.email }}</Description>
        </div>
        <ListBox.ItemIndicator />
      </template>
    </ListBox.VirtualRows>
  </ListBox>
</template>

<script setup lang="ts">
import { Description, Label, ListBox } from '@rysinal/heroui-vue'

const firstNames = [
  'Emma',
  'Liam',
  'Olivia',
  'Noah',
  'Ava',
  'James',
  'Sophia',
  'Oliver',
  'Isabella',
  'Lucas',
  'Mia',
  'Ethan',
  'Charlotte',
  'Mason',
  'Amelia',
  'Logan',
  'Harper',
  'Alexander',
  'Ella',
  'Benjamin',
]
const lastNames = [
  'Smith',
  'Johnson',
  'Williams',
  'Brown',
  'Jones',
  'Garcia',
  'Miller',
  'Davis',
  'Rodriguez',
  'Martinez',
  'Anderson',
  'Taylor',
  'Thomas',
  'Jackson',
  'White',
  'Harris',
  'Clark',
  'Lewis',
  'Robinson',
  'Walker',
]
const users = Array.from({ length: 1000 }, (_, index) => {
  const firstName = firstNames[index % firstNames.length]
  const lastName = lastNames[Math.floor(index / firstNames.length) % lastNames.length]
  const name = `${firstName} ${lastName}`

  return {
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@acme.com`,
    id: index + 1,
    textValue: name,
  }
})
</script>

<style lang="less">
.demo-list-box-virtualized {
  width: 18.75rem;
  height: 25rem;
  overflow-y: auto;
}

.demo-list-box-user {
  display: flex;
  flex-direction: column;
}
</style>
