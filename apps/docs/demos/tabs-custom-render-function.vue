<template>
  <Tabs class="w-full max-w-md" data-custom="foo" default-value="getting-started">
    <Tabs.ListContainer>
      <Tabs.List aria-label="Options">
        <Tabs.Tab href="/guide/introduction.html" value="getting-started">
          Getting Started
          <Tabs.Indicator />
        </Tabs.Tab>
        <Tabs.Tab href="/components/" value="components">
          Components
          <Tabs.Indicator />
        </Tabs.Tab>
        <Tabs.Tab href="https://github.com/rysinal/hero-ui-vue/releases" value="releases">
          Releases
          <Tabs.Indicator />
        </Tabs.Tab>
      </Tabs.List>
    </Tabs.ListContainer>
  </Tabs>
</template>

<script setup lang="ts">
import { Tabs } from '@rysinal/heroui-vue'
</script>
