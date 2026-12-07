<template>
  <form class="flex flex-col gap-4" @submit.prevent="submit">
    <SwitchGroup>
      <Switch name="notifications" value="on">Enable notifications</Switch>
      <Switch name="newsletter" value="on" default-selected>Subscribe to newsletter</Switch>
      <Switch name="marketing" value="on">Receive marketing updates</Switch>
    </SwitchGroup>
    <Button class="mt-4" size="sm" type="submit" variant="primary">Submit</Button>
  </form>
</template>

<script setup lang="ts">
import { Button, Switch, SwitchGroup } from '@rysinal/heroui-vue'

function submit(event: SubmitEvent) {
  const values = [...new FormData(event.currentTarget as HTMLFormElement).entries()]
  window.alert(`Form submitted with:\n${values.map(([key, value]) => `${key}: ${value}`).join('\n')}`)
}
</script>
