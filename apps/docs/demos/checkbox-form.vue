<template>
  <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
    <div class="flex flex-col gap-3">
      <Checkbox id="form-notifications" name="notifications" value="on">
        <Label for="form-notifications">Enable notifications</Label>
      </Checkbox>
      <Checkbox id="form-newsletter" default-selected name="newsletter" value="on">
        <Label for="form-newsletter">Subscribe to newsletter</Label>
      </Checkbox>
      <Checkbox id="form-marketing" name="marketing" value="on">
        <Label for="form-marketing">Receive marketing updates</Label>
      </Checkbox>
    </div>
    <Button class="mt-4" size="sm" type="submit" variant="primary">Submit</Button>
  </form>
</template>

<script setup lang="ts">
import { Button, Checkbox, Label } from '@rysinal/heroui-vue'

function handleSubmit(event: SubmitEvent) {
  const formData = new FormData(event.currentTarget as HTMLFormElement)
  const values = Array.from(formData.entries()).map(([key, value]) => `${key}: ${value}`)
  window.alert(`Form submitted with:\n${values.join('\n')}`)
}
</script>
