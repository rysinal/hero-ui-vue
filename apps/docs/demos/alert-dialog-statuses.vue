<template>
  <div class="flex flex-wrap gap-4">
    <AlertDialog v-for="example in examples" :key="example.status">
      <Button :class="example.className">{{ example.trigger }}</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog class="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon :status="example.status" />
              <AlertDialog.Heading>{{ example.heading }}</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body><p>{{ example.body }}</p></AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">{{ example.cancel }}</Button>
              <Button slot="close" :variant="example.status === 'danger' ? 'danger' : 'primary'">
                {{ example.confirm }}
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  </div>
</template>

<script setup lang="ts">
import { AlertDialog, Button } from '@rysinal/heroui-vue'

const examples = [
  {
    status: 'accent',
    className: 'bg-accent-soft text-accent-soft-foreground',
    trigger: 'Sign Out',
    heading: 'Sign out of your account?',
    body: "You'll need to sign in again to access your account. Any unsaved changes will be lost.",
    cancel: 'Stay Signed In',
    confirm: 'Sign Out',
  },
  {
    status: 'success',
    className: 'bg-success-soft text-success-soft-foreground',
    trigger: 'Complete Task',
    heading: 'Complete this task?',
    body: 'This will mark the task as complete and notify all team members. The task will be moved to your completed list.',
    cancel: 'Not Yet',
    confirm: 'Mark Complete',
  },
  {
    status: 'warning',
    className: 'bg-warning-soft text-warning-soft-foreground',
    trigger: 'Discard Changes',
    heading: 'Discard unsaved changes?',
    body: 'You have unsaved changes that will be permanently lost. Are you sure you want to discard them?',
    cancel: 'Keep Editing',
    confirm: 'Discard',
  },
  {
    status: 'danger',
    className: 'bg-danger-soft text-danger-soft-foreground',
    trigger: 'Delete Account',
    heading: 'Delete your account?',
    body: 'This will permanently delete your account and remove all your data from our servers. This action is irreversible.',
    cancel: 'Cancel',
    confirm: 'Delete Account',
  },
] as const
</script>
