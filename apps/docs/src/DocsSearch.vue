<script setup lang="ts">
import MiniSearch from 'minisearch'
import { ArrowUpRight, FileText, Hash, Search, X } from '@lucide/vue'
import { computed, nextTick, shallowRef, useTemplateRef, watch } from 'vue'
import { useRouter } from 'vue-router'
import { documents } from './content'
import { useDocsI18n } from './i18n'

type Result = { id: string; title: string; page: string; section: boolean }
const { locale, msg, path } = useDocsI18n()
const records = computed(() => documents[locale.value].flatMap(doc => [
  { id: doc.path, title: doc.title, page: doc.title, section: false, english: doc.english.title },
  ...doc.headings.map(heading => ({
    id: `${doc.path}#${heading.id}`, title: heading.title, page: doc.title, section: true,
    english: `${doc.english.title} ${doc.english.headings.find(item => item.id === heading.id)?.title ?? ''}`,
  })),
]))
const defaults = ['/components/button', '/components/tooltip', '/components/list-box', '/guide/installation']
const index = computed(() => {
  const segmenter = locale.value === 'zh' ? new Intl.Segmenter('zh-CN', { granularity: 'word' }) : undefined
  const search = new MiniSearch<Result & { english: string }>({
    fields: ['title', 'page', 'english'], storeFields: ['title', 'page', 'section'],
    ...(segmenter ? { tokenize: (text: string) => Array.from(segmenter.segment(text)).filter(part => part.isWordLike).map(part => part.segment) } : {}),
  })
  search.addAll(records.value)
  return search
})

const router = useRouter()
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const input = useTemplateRef<HTMLInputElement>('query')
const query = shallowRef('')
const selected = shallowRef(0)
const results = computed(() => query.value.trim()
  ? index.value.search(query.value, { prefix: true, fuzzy: 0.16, combineWith: 'AND', boost: { title: 2 } })
    .slice(0, 12).map(hit => ({ id: String(hit.id), title: String(hit.title), page: String(hit.page), section: Boolean(hit.section) }))
  : records.value.filter(record => defaults.some(href => path(href) === record.id)))

watch(query, () => { selected.value = 0 })

function open() {
  if (dialog.value?.open) return
  query.value = ''
  selected.value = 0
  dialog.value?.showModal()
  input.value?.focus()
}

function choose(result: Result) {
  dialog.value?.close()
  void router.push(result.id)
}

async function move(offset: number) {
  const count = results.value.length
  if (!count) return
  selected.value = (selected.value + offset + count) % count
  await nextTick()
  document.getElementById(`search-result-${selected.value}`)?.scrollIntoView({ block: 'nearest' })
}

defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="site-dialog search-dialog" :aria-label="msg.search" @click.self="dialog?.close()">
    <div class="search-box">
      <div class="search-field">
        <Search :size="20" />
        <input
          ref="query" v-model="query" role="combobox" type="search" :aria-label="msg.searchInput"
          aria-controls="search-results" :aria-expanded="true" :aria-activedescendant="results.length ? `search-result-${selected}` : undefined"
          autocomplete="off" :placeholder="msg.searchPlaceholder"
          @keydown.down.prevent="move(1)" @keydown.up.prevent="move(-1)" @keydown.enter.prevent="results[selected] && choose(results[selected])"
        />
        <button type="button" class="icon-button" :title="msg.searchClose" :aria-label="msg.searchClose" @click="dialog?.close()"><X :size="17" /></button>
      </div>
      <p v-if="!results.length" class="search-empty" role="status">{{ msg.noResults }}: {{ query }}</p>
      <ul id="search-results" class="search-results" role="listbox" :aria-label="msg.searchResults">
        <li v-for="(result, position) in results" :id="`search-result-${position}`" :key="result.id" role="option" :aria-selected="position === selected" @mousemove="selected = position">
          <RouterLink :to="result.id" @click.prevent="choose(result)">
            <Hash v-if="result.section" :size="16" /><FileText v-else :size="16" />
            <span><strong>{{ result.title }}</strong><small v-if="result.section">{{ result.page }}</small></span>
            <ArrowUpRight :size="15" />
          </RouterLink>
        </li>
      </ul>
    </div>
  </dialog>
</template>
