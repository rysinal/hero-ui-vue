<script setup lang="ts">
import { Tabs } from '../index'
</script>

<template>
  <Tabs>
    <Tabs.List aria-label="Bare tabs">
      <Tabs.Tab value="disabled" is-disabled>Unavailable</Tabs.Tab>
      <Tabs.Tab value="a">First</Tabs.Tab>
      <Tabs.Tab value="b">Second</Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="a">Panel A</Tabs.Panel>
  </Tabs>
</template>
