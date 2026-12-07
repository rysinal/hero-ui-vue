<template>
  <Form class="flex w-80 max-w-full flex-col gap-3 rounded-xl border border-border/80 bg-surface p-4 shadow-sm" @submit.prevent>
    <TextField is-required name="email" type="email">
      <Label>Work email</Label>
      <Input placeholder="you@company.com" />
    </TextField>
    <Button full-width type="submit">Continue</Button>
  </Form>
</template>

<script setup lang="ts">
import { Button, Form, Input, Label, TextField } from '@rysinal/heroui-vue'
</script>
