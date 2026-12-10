<template>
  <div class="demo-alert-dialog-actions">
    <AlertDialog v-for="size in sizes" :key="size">
      <Button variant="secondary">{{ sizeLabel(size) }}</Button>

      <AlertDialogBackdrop>
        <AlertDialogContainer :size="size">
          <AlertDialogDialog>
            <AlertDialogCloseTrigger />
            <AlertDialogHeader>
              <AlertDialogIcon class="bg-default text-foreground">
                <Rocket class="size-5" />
              </AlertDialogIcon>
              <AlertDialogHeading>Size: {{ sizeLabel(size) }}</AlertDialogHeading>
            </AlertDialogHeader>
            <AlertDialogBody>
              <p v-if="size === 'cover'">
                This alert dialog uses the <code>cover</code> size variant. It spans the full screen
                with margins: 16px on mobile and 40px on desktop. Maintains rounded corners and
                standard padding. Perfect for critical confirmations that need maximum width while
                preserving alert dialog aesthetics.
              </p>
              <p v-else>
                This alert dialog uses the <code>{{ size }}</code> size variant. On mobile devices,
                all sizes adapt to near full-width for optimal viewing. On desktop, each size
                provides a different maximum width to suit various content needs.
              </p>
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button slot="close" variant="tertiary">Cancel</Button>
              <Button slot="close">Confirm</Button>
            </AlertDialogFooter>
          </AlertDialogDialog>
        </AlertDialogContainer>
      </AlertDialogBackdrop>
    </AlertDialog>
  </div>
</template>

<script setup lang="ts">
import { Rocket } from '@lucide/vue'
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
  type AlertDialogSize,
} from '@rysinal/heroui-vue'

const sizes: AlertDialogSize[] = ['xs', 'sm', 'md', 'lg', 'cover']
const sizeLabel = (size: AlertDialogSize) => size.charAt(0).toUpperCase() + size.slice(1)
</script>

<style lang="less">
.demo-alert-dialog-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
