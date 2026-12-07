<template>
  <DisclosureGroup class="w-full max-w-sm rounded-xl bg-default-soft p-2">
    <Disclosure id="billing">
      <Disclosure.Heading>
        <Disclosure.Trigger :as="Button" class="w-full justify-between" variant="ghost">
          Billing<Disclosure.Indicator class="text-muted!" />
        </Disclosure.Trigger>
      </Disclosure.Heading>
      <Disclosure.Content>
        <Disclosure.Body class="text-sm text-muted">Invoices are issued on the first of each month.</Disclosure.Body>
      </Disclosure.Content>
    </Disclosure>
    <Separator class="my-1" />
    <Disclosure id="support">
      <Disclosure.Heading>
        <Disclosure.Trigger :as="Button" class="w-full justify-between" variant="ghost">
          Support<Disclosure.Indicator class="text-muted!" />
        </Disclosure.Trigger>
      </Disclosure.Heading>
      <Disclosure.Content>
        <Disclosure.Body class="text-sm text-muted">
          Reach us at help@heroui.com. Typical response time is under one business day.
        </Disclosure.Body>
      </Disclosure.Content>
    </Disclosure>
  </DisclosureGroup>
</template>

<script setup lang="ts">
import { Button, Disclosure, DisclosureGroup, Separator } from '@rysinal/heroui-vue'
</script>
