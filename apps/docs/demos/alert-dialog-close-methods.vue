<template>
  <div class="flex max-w-2xl flex-col gap-8">
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">Using slot="close"</h3>
      <p class="text-sm text-muted">
        Add <code>slot="close"</code> to a button inside the dialog to close it automatically.
      </p>
      <AlertDialog>
        <Button variant="secondary">Open Dialog</Button>
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog class="sm:max-w-[400px]">
              <AlertDialog.Header>
                <AlertDialog.Icon status="accent" />
                <AlertDialog.Heading>Using slot="close"</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>Both buttons below use <code>slot="close"</code> to close the dialog.</p>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button slot="close" variant="tertiary">Cancel</Button>
                <Button slot="close">Confirm</Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </div>
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">Using the Dialog slot</h3>
      <p class="text-sm text-muted">
        The Dialog slot provides <code>close</code>, so you can run logic before closing.
      </p>
      <AlertDialog>
        <Button variant="secondary">Open Dialog</Button>
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog v-slot="{ close }" class="sm:max-w-[400px]">
              <AlertDialog.Header>
                <AlertDialog.Icon status="success" />
                <AlertDialog.Heading>Using the Dialog slot</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>Either button calls <code>close()</code> from the Dialog slot.</p>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button variant="tertiary" @click="close">Cancel</Button>
                <Button @click="close">Confirm</Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </div>
  </div>
</template>

<script setup lang="ts">
import { AlertDialog, Button } from '@rysinal/heroui-vue'
</script>
