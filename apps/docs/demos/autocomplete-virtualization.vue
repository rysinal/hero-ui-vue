<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { Autocomplete, Description, EmptyState, Label, ListBox, SearchField, useFilter } from '@rysinal/heroui-vue'

const firstNames = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'James', 'Sophia', 'Oliver', 'Isabella', 'Lucas', 'Mia', 'Ethan', 'Charlotte', 'Mason', 'Amelia', 'Logan', 'Harper', 'Alexander', 'Ella', 'Benjamin']
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Jackson', 'White', 'Harris', 'Clark', 'Lewis', 'Robinson', 'Walker']
const users = Array.from({ length: 1000 }, (_, index) => {
  const first = firstNames[index % firstNames.length]!
  const last = lastNames[Math.floor(index / firstNames.length) % lastNames.length]!
  return { id: index + 1, textValue: `${first} ${last}`, email: `${first.toLowerCase()}.${last.toLowerCase()}@acme.com` }
})
const query = shallowRef('')
const { contains } = useFilter({ sensitivity: 'base' })
const results = computed(() => users.filter((user) => contains(user.textValue, query.value) || contains(user.email, query.value)))
</script>

<template>
  <Autocomplete class="w-[300px] max-w-full" placeholder="Select a user">
    <Label>User</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter v-model:input-value="query">
        <SearchField v-model="query" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input aria-label="Search users" placeholder="Search users..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <ListBox.VirtualRows v-if="results.length" :items="results" :row-height="50" :overscan="3">
            <template #default="{ item }">
              <div class="flex min-w-0 flex-col">
                <Label>{{ item.textValue }}</Label>
                <Description class="truncate">{{ item.email }}</Description>
              </div>
              <ListBox.ItemIndicator />
            </template>
          </ListBox.VirtualRows>
          <EmptyState v-else>No results found</EmptyState>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
