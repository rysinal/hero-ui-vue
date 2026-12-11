<script setup lang="ts">
import { useDocsI18n } from './i18n'

const { msg, path } = useDocsI18n()
</script>

<template>
  <main id="docs-main" class="docs-page docs-directory" tabindex="-1">
    <h1>{{ msg.notFound }}</h1>
    <p>{{ msg.notFoundDescription }}</p>
    <RouterLink class="pill-button" :to="path('/components/')">{{ msg.browse }}</RouterLink>
  </main>
</template>
