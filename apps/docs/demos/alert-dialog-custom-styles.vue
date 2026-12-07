<template>
  <AlertDialog>
    <Button variant="secondary">Sign out</Button>
    <AlertDialog.Backdrop class="bg-overlay/50! dark:bg-overlay/60!" variant="blur">
      <AlertDialog.Container>
        <AlertDialog.Dialog class="relative overflow-hidden border border-border/80 bg-surface! shadow-2xl! ring-1 ring-accent/10 sm:max-w-[400px]! dark:border-border/90 dark:ring-accent/15">
          <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-accent/6 to-transparent dark:from-accent/10" />
          <div aria-hidden="true" class="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-accent/35 to-transparent dark:via-accent/45" />
          <AlertDialog.Header class="relative">
            <AlertDialog.Icon status="accent" />
            <AlertDialog.Heading>Sign out of your account?</AlertDialog.Heading>
          </AlertDialog.Header>
          <AlertDialog.Body class="relative">
            <p class="text-muted">
              You will be signed out on this device. Unsaved work in
              <strong class="text-foreground">Acme Workspace</strong> may be lost unless it was saved to the cloud.
            </p>
          </AlertDialog.Body>
          <AlertDialog.Footer v-slot="{ close }">
            <Button variant="tertiary" @click="close">Stay signed in</Button>
            <Button @click="close">Sign out</Button>
          </AlertDialog.Footer>
        </AlertDialog.Dialog>
      </AlertDialog.Container>
    </AlertDialog.Backdrop>
  </AlertDialog>
</template>

<script setup lang="ts">
import { AlertDialog, Button } from '@rysinal/heroui-vue'
</script>
