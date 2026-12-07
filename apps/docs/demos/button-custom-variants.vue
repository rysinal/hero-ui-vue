<template>
  <Button :class="customButton()">Custom Button</Button>
</template>

<script setup lang="ts">
import { Button } from '@rysinal/heroui-vue'
import { buttonVariants, tv } from '@rysinal/heroui-vue-styles'

const customButton = tv({
  extend: buttonVariants,
  base: 'text-base! font-semibold! shadow-md text-shadow-lg data-[pending=true]:opacity-40!',
  variants: {
    radius: { full: 'rounded-full!', lg: 'rounded-lg!', md: 'rounded-md!', sm: 'rounded-sm!' },
    size: { lg: 'h-12! px-8!', md: 'h-11! px-6!', sm: 'h-10! px-4!', xl: 'h-13! px-10!' },
    variant: { primary: 'text-white! dark:bg-white/10! dark:text-white! dark:hover:bg-white/15!' },
  },
  defaultVariants: { radius: 'full', variant: 'primary' },
})
</script>
