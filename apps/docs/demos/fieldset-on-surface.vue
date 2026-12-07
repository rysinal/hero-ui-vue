<template>
  <Surface class="w-full max-w-[428px] rounded-3xl p-6">
    <Form class="w-full max-w-96" @submit.prevent="submit">
      <Fieldset class="w-full">
        <Fieldset.Legend>Profile Settings</Fieldset.Legend>
        <Description>Update your profile information.</Description>
        <Fieldset.Group>
          <TextField is-required name="name" :validate="validateName">
            <Label>Name</Label><Input variant="secondary" placeholder="John Doe" /><FieldError />
          </TextField>
          <TextField is-required name="email" type="email">
            <Label>Email</Label><Input variant="secondary" placeholder="john@example.com" /><FieldError />
          </TextField>
          <TextField is-required name="bio" :validate="validateBio">
            <Label>Bio</Label><Textarea variant="secondary" placeholder="Tell us about yourself..." />
            <Description>Minimum 10 characters</Description><FieldError />
          </TextField>
        </Fieldset.Group>
        <Fieldset.Actions>
          <Button type="submit"><Save :size="16" />Save changes</Button>
          <Button type="reset" variant="tertiary">Cancel</Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
  </Surface>
</template>

<script setup lang="ts">
import { Save } from '@lucide/vue'
import { Button, Description, FieldError, Fieldset, Form, Input, Label, Surface, Textarea, TextField } from '@rysinal/heroui-vue'

const validateName = (value: string) => value.length < 3 ? 'Name must be at least 3 characters' : null
const validateBio = (value: string) => value.length < 10 ? 'Bio must be at least 10 characters' : null
function submit() { window.alert('Form submitted successfully!') }
</script>
