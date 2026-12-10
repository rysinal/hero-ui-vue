<template>
  <ComboBox v-model:input-value="query" class="w-[256px] max-w-full" :filter="serverFilter">
    <Label>Pick a Character</Label>
    <ComboBox.InputGroup>
      <Input placeholder="Star Wars characters..." />
      <ComboBox.Trigger />
    </ComboBox.InputGroup>
    <ComboBox.Popover>
      <ListBox :aria-busy="loading">
        <ListBoxItem v-for="character in items" :key="character.name" :text-value="character.name" :value="character.name">
          {{ character.name }}
          <ListBoxItemIndicator />
        </ListBoxItem>
        <p v-if="loadError" class="px-3 py-2 text-sm text-muted" role="status">Could not load characters.</p>
        <p v-else-if="!loading && !items.length" class="px-3 py-2 text-sm text-muted" role="status">No characters found.</p>
        <div v-if="loading || nextPage !== null" ref="more" class="flex min-h-8 items-center justify-center gap-2 py-2 text-sm text-muted">
          <template v-if="loading">
            <Spinner size="sm" />
            {{ items.length > 0 ? 'Loading more...' : 'Loading...' }}
          </template>
        </div>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch, watchEffect } from 'vue'
import { ComboBox, Input, Label, ListBox, ListBoxItem, ListBoxItemIndicator, Spinner } from '@rysinal/heroui-vue'

interface Character { name: string }

const query = shallowRef('')
const items = shallowRef<Character[]>([])
const loading = shallowRef(false)
const loadError = shallowRef(false)
const nextPage = shallowRef<number | null>(1)
const more = useTemplateRef<HTMLDivElement>('more')
const serverFilter = () => true
let controller: AbortController | undefined

async function loadPage() {
  const page = nextPage.value
  if (page === null || loading.value) return

  const request = new AbortController()
  controller = request
  loading.value = true
  try {
    const params = new URLSearchParams({ search: query.value, page: String(page) })
    const response = await fetch(`https://swapi.py4e.com/api/people/?${params}`, { signal: request.signal })
    if (!response.ok) throw new Error('Character search failed')
    const data = await response.json() as { results: Character[]; next: string | null }
    if (controller !== request || request.signal.aborted) return

    items.value = [...items.value, ...data.results]
    nextPage.value = data.next ? page + 1 : null
  } catch {
    if (controller !== request || request.signal.aborted) return
    loadError.value = true
    nextPage.value = null
  } finally {
    if (controller === request) loading.value = false
  }
}

function search() {
  // A slow previous request must not replace the results of a newer query.
  controller?.abort()
  loading.value = false
  loadError.value = false
  items.value = []
  nextPage.value = 1
  void loadPage()
}

onMounted(search)
watch(query, search)
watchEffect((cleanup) => {
  const sentinel = more.value
  if (!sentinel || loading.value || nextPage.value === null) return
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) void loadPage()
  }, { root: sentinel.closest('[data-slot="combo-box-popover"]') })
  observer.observe(sentinel)
  cleanup(() => observer.disconnect())
})
onBeforeUnmount(() => controller?.abort())
</script>
