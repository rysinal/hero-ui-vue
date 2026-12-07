<script setup lang="ts">
import { Autocomplete, Description, EmptyState, Label, ListBox, SearchField, useFilter } from '@rysinal/heroui-vue'

const currencies = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'CHF', name: 'Swiss Franc', symbol: '₣' },
].map((item) => ({ ...item, id: item.code.toLowerCase(), label: `${item.code} ${item.name}` }))

const { contains } = useFilter({ sensitivity: 'base' })
</script>

<template>
  <Autocomplete class="w-64 max-w-full" default-value="usd" placeholder="Select a currency">
    <Label>Currency</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value v-slot="{ defaultChildren, state }">
        <template v-if="state.selectedItems.length">
          <span v-for="item in currencies.filter(({ id }) => id === state.selectedItems[0]?.key)" :key="item.id" class="flex min-w-0 items-center gap-1.5">
            <span class="font-medium">{{ item.symbol }}</span>
            <span>{{ item.code }}</span>
            <span class="truncate text-[color:var(--color-muted)]">{{ item.name }}</span>
          </span>
        </template>
        <template v-else>{{ defaultChildren }}</template>
      </Autocomplete.Value>
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter v-slot="{ inputValue }" :filter="contains">
        <SearchField variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input aria-label="Search currencies" placeholder="Search currencies..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <ListBox.Item v-for="item in currencies" :id="item.id" :key="item.id" :text-value="item.label">
            <div class="flex flex-col"><Label>{{ item.code }}</Label><Description>{{ item.name }}</Description></div>
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <EmptyState v-if="!currencies.some(({ label }) => contains(label, inputValue))">No results found</EmptyState>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
