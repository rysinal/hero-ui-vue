<script setup lang="ts">
import { Button, Sheet } from '@rysinal/heroui-vue'
</script>

<template>
  <Sheet>
    <Sheet.Trigger><Button variant="secondary">Open Parent Sheet</Button></Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content class="max-w-[420px]">
        <Sheet.Dialog class="h-[320px]">
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header><Sheet.Heading>Parent Sheet</Sheet.Heading></Sheet.Header>
          <Sheet.Body class="flex flex-col justify-between pb-4!">
            <p class="mb-4 text-sm text-[color:var(--color-muted)]">This is the parent sheet. Open a nested sheet from here; the parent will scale down and the child slides on top.</p>
            <Sheet.NestedRoot>
              <Sheet.Trigger><Button full-width variant="secondary">Open Nested Sheet</Button></Sheet.Trigger>
              <Sheet.Backdrop>
                <Sheet.Content class="max-w-[420px]">
                  <Sheet.Dialog class="h-[320px]">
                    <Sheet.Handle />
                    <Sheet.CloseTrigger />
                    <Sheet.Header><Sheet.Heading>Nested Sheet</Sheet.Heading></Sheet.Header>
                    <Sheet.Body>
                      <p class="mb-4 text-sm text-[color:var(--color-muted)]">This is a nested sheet that sits on top of the parent. Drag it down to dismiss and return to the parent sheet.</p>
                      <Sheet.NestedRoot>
                        <Sheet.Trigger><Button full-width variant="secondary">Go Deeper</Button></Sheet.Trigger>
                        <Sheet.Backdrop>
                          <Sheet.Content class="max-w-[420px]">
                            <Sheet.Dialog class="h-[320px]">
                              <Sheet.Handle />
                              <Sheet.CloseTrigger />
                              <Sheet.Header><Sheet.Heading>Third Level</Sheet.Heading></Sheet.Header>
                              <Sheet.Body>
                                <p class="text-sm text-[color:var(--color-muted)]">Three levels deep! Each parent sheet scales down as the next one opens, creating a stacking effect.</p>
                              </Sheet.Body>
                              <Sheet.Footer><Sheet.Close><Button full-width>Close</Button></Sheet.Close></Sheet.Footer>
                            </Sheet.Dialog>
                          </Sheet.Content>
                        </Sheet.Backdrop>
                      </Sheet.NestedRoot>
                    </Sheet.Body>
                    <Sheet.Footer><Sheet.Close><Button variant="secondary">Back</Button></Sheet.Close></Sheet.Footer>
                  </Sheet.Dialog>
                </Sheet.Content>
              </Sheet.Backdrop>
            </Sheet.NestedRoot>
          </Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
