<template>
  <Modal>
    <Button variant="secondary">Open Contact Form</Button>
    <ModalBackdrop>
      <ModalContainer placement="auto">
        <ModalDialog class="demo-modal-form-dialog">
          <ModalCloseTrigger />
          <ModalHeader>
            <ModalIcon class="bg-accent-soft text-accent-soft-foreground">
              <Mail class="size-5" />
            </ModalIcon>
            <ModalHeading>Contact Us</ModalHeading>
            <p class="demo-modal-form-copy">
              Fill out the form below and we'll get back to you. The modal adapts automatically
              when the keyboard appears on mobile.
            </p>
          </ModalHeader>
          <ModalBody class="demo-modal-form-body">
            <Surface>
              <form class="demo-modal-form" @submit.prevent>
                <TextField class="w-full" full-width label="Name" name="name" placeholder="Enter your name" variant="secondary" />
                <TextField class="w-full" full-width label="Email" name="email" placeholder="Enter your email" type="email" variant="secondary" />
                <TextField class="w-full" full-width label="Phone" name="phone" placeholder="Enter your phone number" type="tel" variant="secondary" />
                <TextField class="w-full" full-width label="Company" name="company" placeholder="Enter your company name" variant="secondary" />
                <TextField class="w-full" full-width label="Message" name="message" placeholder="Enter your message" variant="secondary" />
              </form>
            </Surface>
          </ModalBody>
          <ModalFooter>
            <Button slot="close" variant="secondary">Cancel</Button>
            <Button slot="close">Send Message</Button>
          </ModalFooter>
        </ModalDialog>
      </ModalContainer>
    </ModalBackdrop>
  </Modal>
</template>

<script setup lang="ts">
import { Mail } from '@lucide/vue'
import {
  Button,
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalCloseTrigger,
  ModalContainer,
  ModalDialog,
  ModalFooter,
  ModalHeader,
  ModalHeading,
  ModalIcon,
  Surface,
  TextField,
} from '@rysinal/heroui-vue'

</script>

<style lang="less">
.demo-modal-form-dialog {
  max-width: 28rem;
}

.demo-modal-form-copy {
  margin: 0.375rem 0 0;
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: var(--muted);
}

.demo-modal-form-body {
  padding: 1.5rem;
}

.demo-modal-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
