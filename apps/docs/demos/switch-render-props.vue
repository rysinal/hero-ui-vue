<template>
  <Switch v-slot="{ isSelected }">
    <Switch.Content>
      <Switch.Control><Switch.Thumb /></Switch.Control>
      {{ isSelected ? 'Enabled' : 'Disabled' }}
    </Switch.Content>
  </Switch>
</template>

<script setup lang="ts">
import { Switch } from '@rysinal/heroui-vue'
</script>
