<template>
  <AlertDialog>
    <Button variant="danger">Delete Account</Button>
    <AlertDialog.Backdrop
      class="bg-linear-to-t from-red-950/90 via-red-950/50 to-transparent dark:from-red-950/95 dark:via-red-950/60"
      variant="blur"
    >
      <AlertDialog.Container>
        <AlertDialog.Dialog class="sm:max-w-[420px]">
          <AlertDialog.CloseTrigger />
          <AlertDialog.Header class="items-center text-center">
            <AlertDialog.Icon status="danger"><TriangleAlert class="size-5" /></AlertDialog.Icon>
            <AlertDialog.Heading>Permanently delete your account?</AlertDialog.Heading>
          </AlertDialog.Header>
          <AlertDialog.Body>
            <p>
              This action cannot be undone. All your data, settings, and content will be
              permanently removed from our servers. The red backdrop emphasizes that the
              action can't be undone.
            </p>
          </AlertDialog.Body>
          <AlertDialog.Footer class="flex-col-reverse">
            <Button slot="close" class="w-full">Keep Account</Button>
            <Button slot="close" class="w-full" variant="danger">Delete Forever</Button>
          </AlertDialog.Footer>
        </AlertDialog.Dialog>
      </AlertDialog.Container>
    </AlertDialog.Backdrop>
  </AlertDialog>
</template>

<script setup lang="ts">
import { TriangleAlert } from '@lucide/vue'
import { AlertDialog, Button } from '@rysinal/heroui-vue'
</script>
