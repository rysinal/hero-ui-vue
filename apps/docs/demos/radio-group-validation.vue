<template>
  <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
    <RadioGroup v-slot="{ isInvalid }" is-required name="plan-validation">
      <Label>Subscription plan</Label>
      <Radio value="starter">
        <Label>Starter</Label>
        <Description>For side projects and small teams</Description>
      </Radio>
      <Radio value="pro">
        <Label>Pro</Label>
        <Description>Advanced reporting and analytics</Description>
      </Radio>
      <Radio value="teams">
        <Label>Teams</Label>
        <Description>Share access with up to 10 teammates</Description>
      </Radio>
      <FieldError v-if="isInvalid">Choose a subscription before continuing.</FieldError>
    </RadioGroup>
    <Button class="mt-2 w-fit" type="submit">Submit</Button>
    <p v-if="message" class="text-sm text-muted">{{ message }}</p>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Description, FieldError, Label, Radio, RadioGroup } from '@rysinal/heroui-vue'

const message = ref('')

function handleSubmit(event: SubmitEvent) {
  const value = new FormData(event.currentTarget as HTMLFormElement).get('plan-validation')
  message.value = `Your chosen plan is: ${value}`
}
</script>
