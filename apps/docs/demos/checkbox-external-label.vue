<template>
  <div class="flex items-center gap-3">
    <Checkbox id="external-label-marketing">
      <Checkbox.Content>
        <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
      </Checkbox.Content>
    </Checkbox>
    <Label for="external-label-marketing">Send me marketing emails</Label>
  </div>
</template>

<script setup lang="ts">
import { Checkbox, Label } from '@rysinal/heroui-vue'
</script>
