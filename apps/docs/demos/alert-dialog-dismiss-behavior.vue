<template>
  <div class="flex max-w-sm flex-col gap-6">
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">isDismissable</h3>
      <p class="text-sm text-muted">
        Controls whether clicking the backdrop closes the dialog. Alert dialogs usually require an
        explicit choice, so this defaults to <code>false</code>. Set it to <code>true</code> for
        less critical confirmations.
      </p>
      <AlertDialog>
        <Button variant="secondary">Open Alert Dialog</Button>
        <AlertDialog.Backdrop :is-dismissable="false">
          <AlertDialog.Container>
            <AlertDialog.Dialog class="sm:max-w-[400px]">
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon status="danger"><Info class="size-5" /></AlertDialog.Icon>
                <AlertDialog.Heading>isDismissable = false</AlertDialog.Heading>
                <p class="text-sm leading-5 text-muted">Clicking the backdrop won't close this alert dialog</p>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>Click the overlay to see that it stays open. Use the action buttons to close it.</p>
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
      <h3 class="text-lg font-semibold">isKeyboardDismissDisabled</h3>
      <p class="text-sm text-muted">
        Controls whether Escape can dismiss the alert dialog. This defaults to <code>true</code>.
        Set it to <code>false</code> to enable Escape.
      </p>
      <AlertDialog>
        <Button variant="secondary">Open Alert Dialog</Button>
        <AlertDialog.Backdrop is-keyboard-dismiss-disabled>
          <AlertDialog.Container>
            <AlertDialog.Dialog class="sm:max-w-[400px]">
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon status="accent"><Info class="size-5" /></AlertDialog.Icon>
                <AlertDialog.Heading>isKeyboardDismissDisabled = true</AlertDialog.Heading>
                <p class="text-sm leading-5 text-muted">ESC key is disabled</p>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>Press Escape to see that it stays open. Use the action buttons to close it.</p>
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
  </div>
</template>

<script setup lang="ts">
import { Info } from '@lucide/vue'
import { AlertDialog, Button } from '@rysinal/heroui-vue'
</script>
