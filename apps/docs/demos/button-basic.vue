<template>
  <Button v-bind="$attrs" @click="handlePress">Click me</Button>
</template>

<script setup>
import { Button } from '@rysinal/heroui-vue'

const handlePress = () => {
  console.log('Button pressed')
}
</script>
