<template>
  <Checkbox v-bind="$attrs" id="basic-terms" name="basic-terms">
    <Label for="basic-terms">Accept terms and conditions</Label>
  </Checkbox>
</template>

<script setup>
import { Checkbox, Label } from '@rysinal/heroui-vue'
</script>
