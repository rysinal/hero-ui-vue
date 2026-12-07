<template>
  <Form class="w-full max-w-96" @submit.prevent="submit">
    <Fieldset :class="shell">
      <Fieldset.Legend class="font-medium text-neutral-800! dark:text-neutral-100!">Profile Settings</Fieldset.Legend>
      <Description>Update your profile information.</Description>
      <Fieldset.Group>
        <TextField is-required name="name" :validate="validateName">
          <Label>Name</Label><Input :class="field" placeholder="John Doe" /><FieldError />
        </TextField>
        <TextField is-required name="email" type="email">
          <Label>Email</Label><Input :class="field" placeholder="john@example.com" /><FieldError />
        </TextField>
        <TextField is-required name="bio" :validate="validateBio">
          <Label>Bio</Label><Textarea :class="field" placeholder="Tell us about yourself..." />
          <Description>Minimum 10 characters</Description><FieldError />
        </TextField>
      </Fieldset.Group>
      <Fieldset.Actions>
        <Button type="submit"><Save :size="16" />Save changes</Button>
        <Button type="reset" variant="tertiary">Cancel</Button>
      </Fieldset.Actions>
    </Fieldset>
  </Form>
</template>

<script setup lang="ts">
import { Save } from '@lucide/vue'
import { Button, Description, FieldError, Fieldset, Form, Input, Label, Textarea, TextField } from '@rysinal/heroui-vue'

const shell = 'rounded-xl border border-border/70 bg-linear-to-b from-neutral-50/90 to-white p-4 ring-1 ring-black/5 dark:from-neutral-900/80 dark:to-neutral-900 dark:ring-white/10'
const field = 'rounded-xl! border-border/80! bg-surface! shadow-sm! ring-1 ring-black/5 focus-visible:ring-2 focus-visible:ring-neutral-400/25 dark:ring-white/10 dark:focus-visible:ring-neutral-500/30'

const validateName = (value: string) => value.length < 3 ? 'Name must be at least 3 characters' : null
const validateBio = (value: string) => value.length < 10 ? 'Bio must be at least 10 characters' : null
function submit() { window.alert('Form submitted successfully!') }
</script>
