<template>
  <RadioGroup as="div" data-custom="foo" default-value="premium" name="plan-custom-render">
    <Label>Plan selection</Label>
    <Description>Choose the plan that suits you best</Description>
    <Radio v-for="plan in plans" :key="plan.value" :value="plan.value">
      <Radio.Content>
        <Radio.Control><Radio.Indicator /></Radio.Control>
        {{ plan.label }}
      </Radio.Content>
      <Description>{{ plan.description }}</Description>
    </Radio>
  </RadioGroup>
</template>

<script setup lang="ts">
import { Description, Label, Radio, RadioGroup } from '@rysinal/heroui-vue'

const plans = [
  { value: 'basic', label: 'Basic Plan', description: 'Includes 100 messages per month' },
  { value: 'premium', label: 'Premium Plan', description: 'Includes 200 messages per month' },
  { value: 'business', label: 'Business Plan', description: 'Unlimited messages' },
]
</script>
