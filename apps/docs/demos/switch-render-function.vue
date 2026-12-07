<template>
  <Switch as="div" data-custom="foo">
    <Switch.Content>
      <Switch.Control><Switch.Thumb /></Switch.Control>
      Enable notifications
    </Switch.Content>
  </Switch>
</template>

<script setup lang="ts">
import { Switch } from '@rysinal/heroui-vue'
</script>
