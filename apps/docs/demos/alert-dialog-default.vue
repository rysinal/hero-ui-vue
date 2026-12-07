<template>
  <AlertDialog>
    <Button variant="danger">Delete Project</Button>

    <AlertDialogBackdrop>
      <AlertDialogContainer>
        <AlertDialogDialog class="demo-alert-dialog">
          <AlertDialogCloseTrigger />
          <AlertDialogHeader>
            <AlertDialogIcon status="danger" />
            <AlertDialogHeading>Delete project permanently?</AlertDialogHeading>
          </AlertDialogHeader>
          <AlertDialogBody>
            <p>
              This will permanently delete <strong>My Awesome Project</strong> and all of its data.
              This action cannot be undone.
            </p>
          </AlertDialogBody>
          <AlertDialogFooter v-slot="{ close }">
            <Button variant="tertiary" @click="close">Cancel</Button>
            <Button variant="danger" @click="close">Delete Project</Button>
          </AlertDialogFooter>
        </AlertDialogDialog>
      </AlertDialogContainer>
    </AlertDialogBackdrop>
  </AlertDialog>
</template>

<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogBody,
  AlertDialogCloseTrigger,
  AlertDialogContainer,
  AlertDialogDialog,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogHeading,
  AlertDialogIcon,
  Button,
} from '@rysinal/heroui-vue'
</script>

<style lang="less">
.demo-alert-dialog {
  max-width: 25rem;
}
</style>
