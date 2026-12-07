<template>
  <RadioGroup class="w-full max-w-sm gap-3 **:data-[slot=radio]:mt-0" default-value="yearly" name="billing" variant="secondary">
    <Label>Billing cycle</Label>
    <Description>Choose how often you are charged.</Description>
    <Radio v-for="item in options" :key="item.value" :value="item.value">
      <Radio.Content
        class="group flex w-full items-start gap-3 rounded-xl border border-success/10 bg-success-soft/30 px-4 py-3 transition-colors data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-success/15 data-[hovered=true]:bg-success-soft-hover data-[selected=true]:border-success/30 data-[selected=true]:bg-success-soft data-[selected=true]:data-[hovered=true]:bg-success-soft-hover"
      >
        <Radio.Control
          class="mt-0.5 size-5 shrink-0 rounded-full border border-border bg-default shadow-none group-data-[pressed=true]:scale-95 group-data-[selected=true]:border-transparent group-data-[selected=true]:bg-success group-data-[selected=true]:group-data-[pressed=true]:bg-success-hover"
        >
          <Radio.Indicator
            class="before:rounded-full before:bg-default group-data-[selected=true]:before:scale-50 group-data-[selected=true]:before:bg-success-foreground group-data-[selected=true]:group-data-[pressed=true]:before:scale-[0.57]"
          />
        </Radio.Control>
        <div class="flex flex-col gap-0.5">
          <span class="font-medium text-foreground group-data-[selected=true]:text-success-soft-foreground">{{ item.label }}</span>
          <Description class="group-data-[selected=true]:text-success-soft-foreground/80">{{ item.description }}</Description>
        </div>
      </Radio.Content>
    </Radio>
  </RadioGroup>
</template>

<script setup lang="ts">
import { Description, Label, Radio, RadioGroup } from '@rysinal/heroui-vue'

const options = [
  { value: 'monthly', label: 'Monthly', description: '$12 billed every month' },
  { value: 'yearly', label: 'Yearly', description: '$120 billed once a year' },
]
</script>
