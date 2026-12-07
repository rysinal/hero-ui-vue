<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { Button, EmptyState, SearchField, Sheet } from '@rysinal/heroui-vue'
import SheetProfessionOptions from './sheet-profession-options.vue'
import { professions } from './sheet-professions-data'

const open = shallowRef(false)
const search = shallowRef('')
const selected = shallowRef('')
const filtered = computed(() => professions.filter(({ name }) => name.toLowerCase().includes(search.value.toLowerCase())))

function changeOpen(value: boolean) {
  open.value = value
  if (!value) search.value = ''
}

function select(key: string | number) {
  const profession = professions.find(({ id }) => id === Number(key))
  if (profession) {
    selected.value = profession.name
    changeOpen(false)
  }
}
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <Sheet :is-open="open" :snap-points="['355px']" @open-change="changeOpen">
      <Sheet.Trigger><Button variant="secondary">Choose Occupation</Button></Sheet.Trigger>
      <Sheet.Backdrop>
        <Sheet.Content class="max-h-[95vh]! max-w-[420px]">
          <Sheet.Dialog aria-label="Choose Occupation">
            <Sheet.Handle />
            <Sheet.Body class="flex flex-col overflow-hidden! p-0!">
              <div class="px-4 pt-1 pb-2">
                <SearchField v-model="search" variant="secondary">
                  <SearchField.Group>
                    <SearchField.SearchIcon />
                    <SearchField.Input aria-label="Search occupations" placeholder="Search" />
                    <SearchField.ClearButton />
                  </SearchField.Group>
                </SearchField>
              </div>
              <EmptyState v-if="!filtered.length" class="flex min-h-32 flex-1 flex-col items-center justify-center gap-2">
                <svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 20 20" class="size-5 text-[color:var(--color-muted)]">
                  <circle cx="8.5" cy="8.5" r="5.75" />
                  <path d="m13 13 4 4" />
                </svg>
                <p class="text-sm text-[color:var(--color-muted)]">No occupations found.</p>
              </EmptyState>
              <SheetProfessionOptions v-else :items="filtered" @action="select" />
            </Sheet.Body>
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
    <p class="m-0! text-sm text-muted">
      Selected: <span class="font-medium text-[color:var(--color-foreground)]">{{ selected }}</span>
    </p>
  </div>
</template>
