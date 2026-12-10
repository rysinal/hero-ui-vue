<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="Menu" variant="secondary">Share</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item value="copy-link" text-value="Copy Link">
          <Label>Copy Link</Label>
        </Dropdown.Item>
        <Dropdown.Item value="facebook" text-value="Facebook"><Label>Facebook</Label></Dropdown.Item>
        <Dropdown.SubmenuTrigger>
          <template #trigger>
            <Dropdown.Item value="share" text-value="More options">
              <Label>More options</Label>
              <Dropdown.SubmenuIndicator>
                <ArrowRight class="size-3.5 text-muted" />
              </Dropdown.SubmenuIndicator>
            </Dropdown.Item>
          </template>
          <Dropdown.Menu>
            <Dropdown.Item value="whatsapp" text-value="WhatsApp"><Label>WhatsApp</Label></Dropdown.Item>
            <Dropdown.Item value="telegram" text-value="Telegram"><Label>Telegram</Label></Dropdown.Item>
            <Dropdown.SubmenuTrigger>
              <template #trigger>
                <Dropdown.Item value="email" text-value="Email">
                  <Label>Email</Label>
                  <Dropdown.SubmenuIndicator><ChevronRight class="size-3.5 text-muted" /></Dropdown.SubmenuIndicator>
                </Dropdown.Item>
              </template>
              <Dropdown.Menu>
                <Dropdown.Item value="work" text-value="Work email"><Label>Work email</Label></Dropdown.Item>
                <Dropdown.Item value="personal" text-value="Personal email"><Label>Personal email</Label></Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.SubmenuTrigger>
            <Dropdown.Item value="discord" text-value="Discord"><Label>Discord</Label></Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown.SubmenuTrigger>
        <Dropdown.SubmenuTrigger>
          <template #trigger>
            <Dropdown.Item value="other" text-value="Other">
              <Label>Other (default indicator)</Label>
              <Dropdown.SubmenuIndicator />
            </Dropdown.Item>
          </template>
          <Dropdown.Menu>
            <Dropdown.Item value="sms" text-value="SMS"><Label>SMS</Label></Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown.SubmenuTrigger>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>

<script setup lang="ts">
import { ArrowRight, ChevronRight } from '@lucide/vue'
import { Button, Dropdown, Label } from '@rysinal/heroui-vue'
</script>
