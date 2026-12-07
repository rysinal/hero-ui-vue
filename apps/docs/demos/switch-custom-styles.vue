<template>
  <Switch id="autosave">
    <Switch.Content>
      <Switch.Control class="[--switch-control-bg-checked-hover:var(--success)] [--switch-control-bg-checked:var(--success)]">
        <Switch.Thumb />
      </Switch.Control>
      <div class="flex flex-col gap-0.5">
        <Label>Auto-save drafts</Label>
        <Description>Changes are saved as you type.</Description>
      </div>
    </Switch.Content>
  </Switch>
</template>

<script setup lang="ts">
import { Description, Label, Switch } from '@rysinal/heroui-vue'
</script>
