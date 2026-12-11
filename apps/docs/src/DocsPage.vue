<script setup lang="ts">
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import CodePanel from './CodePanel.vue'
import CopyButton from './CopyButton.vue'
import DemoPreview from './DemoPreview.vue'
import PageOutline from './PageOutline.vue'
import { navigation, sourceRoot, type DocPage } from './content'
import { useDocsI18n } from './i18n'

const props = defineProps<{ page: DocPage; path: string; file: string }>()
const router = useRouter()
const { locale, msg } = useDocsI18n()
const orderedDocs = computed(() => navigation[locale.value].flatMap(group => group.items))
const position = computed(() => orderedDocs.value.findIndex(doc => doc.path === props.path))
const previous = computed(() => orderedDocs.value[position.value - 1])
const next = computed(() => orderedDocs.value[position.value + 1])
const source = computed(() => `${sourceRoot}/blob/develop/apps/docs/${props.file.slice(3)}`)

function follow(event: MouseEvent) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href]')
  const href = link?.getAttribute('href')
  if (!href || (!href.startsWith('#') && !/^\/(?:zh\/)?(guide|components)\//.test(href))) return
  event.preventDefault()
  void router.push(href.startsWith('#') ? { hash: href } : href)
}
</script>

<template>
  <div class="article-layout">
    <PageOutline :headings="page.headings" :source="source" />
    <main id="docs-main" class="docs-page docs-article" tabindex="-1">
      <header class="page-heading">
        <h1 :id="page.id">{{ page.title }}</h1>
        <div class="article-actions">
          <CopyButton :label="msg.copyPage" link />
          <RouterLink v-if="previous" :to="previous.path" class="icon-button" :aria-label="`${msg.previous}: ${previous.title}`" :title="previous.title"><ArrowLeft :size="16" /></RouterLink>
          <RouterLink v-if="next" :to="next.path" class="icon-button" :aria-label="`${msg.next}: ${next.title}`" :title="next.title"><ArrowRight :size="16" /></RouterLink>
        </div>
        <p v-if="page.intro" v-html="page.intro" @click="follow" />
      </header>

      <template v-for="(block, index) in page.blocks" :key="index">
        <!-- HTML comes from the repository Markdown compiler, not browser input. -->
        <div v-if="block.type === 'html'" class="docs-prose" v-html="block.html" @click="follow" />
        <CodePanel v-else-if="block.type === 'code'" :samples="block.samples" />
        <DemoPreview v-else :id="block.id" :code="block.source" :html="block.html" :demo="block.component" />
      </template>

      <nav class="article-footer" :aria-label="msg.adjacent">
        <RouterLink v-if="previous" :to="previous.path"><ArrowLeft :size="16" /><span>{{ previous.title }}</span></RouterLink>
        <RouterLink v-if="next" :to="next.path" class="footer-next"><span>{{ next.title }}</span><ArrowRight :size="16" /></RouterLink>
      </nav>
    </main>
  </div>
</template>
