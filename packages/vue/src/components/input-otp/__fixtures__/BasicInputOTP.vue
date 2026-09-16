<script setup lang="ts">
import { InputOTP } from '../index'

interface BasicInputOTPProps {
  ariaLabel?: string
  maxLength?: number
}

defineProps<BasicInputOTPProps>()
</script>

<template>
  <InputOTP :aria-label="ariaLabel" :max-length="maxLength ?? 6">
    <InputOTP.Group>
      <InputOTP.Slot
        v-for="index in maxLength ?? 6"
        :key="index - 1"
        :index="index - 1"
      />
    </InputOTP.Group>
  </InputOTP>
</template>
