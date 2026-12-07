<template>
  <div class="flex w-72 max-w-full flex-col gap-2">
    <Label for="verify-otp">Verify account</Label>
    <InputOTP id="verify-otp" :max-length="6">
      <InputOTP.Group><InputOTP.Slot v-for="index in [0, 1, 2]" :index="index" :key="index" :class="slotClass" /></InputOTP.Group>
      <InputOTP.Separator class="bg-border" />
      <InputOTP.Group><InputOTP.Slot v-for="index in [3, 4, 5]" :index="index" :key="index" :class="slotClass" /></InputOTP.Group>
    </InputOTP>
    <Link class="text-sm text-link" href="#" @click.prevent>Resend code</Link>
  </div>
</template>

<script setup lang="ts">
import { InputOTP, Label, Link } from '@rysinal/heroui-vue'

const slotClass = 'rounded-lg! border-border/80! bg-default! data-[active=true]:border-accent/40! data-[active=true]:bg-accent-soft!'
</script>
