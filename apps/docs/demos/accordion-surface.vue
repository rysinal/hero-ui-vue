<template>
  <Accordion class="w-full max-w-md text-left" variant="surface">
    <AccordionItem v-for="item in items" :key="item.title" :value="item.title">
      <AccordionHeading>
        <AccordionTrigger>
          <component :is="item.icon" aria-hidden="true" class="me-3 size-4 shrink-0 text-muted" />
          {{ item.title }}
          <AccordionIndicator />
        </AccordionTrigger>
      </AccordionHeading>
      <AccordionPanel>
        <AccordionBody>{{ item.content }}</AccordionBody>
      </AccordionPanel>
    </AccordionItem>
  </Accordion>
</template>

<script setup lang="ts">
import { CreditCard, Globe, Package, Receipt, RotateCcw, ShoppingBag } from '@lucide/vue'
import {
  Accordion,
  AccordionBody,
  AccordionHeading,
  AccordionIndicator,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@rysinal/heroui-vue'

const items = [
  {
    title: 'How do I place an order?',
    icon: ShoppingBag,
    content:
      "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide shipping and payment information to complete your purchase.",
  },
  {
    title: 'Can I modify or cancel my order?',
    icon: Receipt,
    content:
      "Yes, you can modify or cancel your order before it's shipped. Once your order is processed, you can't make changes.",
  },
  {
    title: 'What payment methods do you accept?',
    icon: CreditCard,
    content: 'We accept all major credit cards, including Visa, Mastercard, and American Express.',
  },
  {
    title: 'How much does shipping cost?',
    icon: Package,
    content:
      'Shipping costs vary based on your location and the size of your order. We offer free shipping for orders over $50.',
  },
  {
    title: 'Do you ship internationally?',
    icon: Globe,
    content:
      'Yes, we ship to most countries. Please check our shipping rates and policies for more information.',
  },
  {
    title: 'How do I request a refund?',
    icon: RotateCcw,
    content:
      "If you're not satisfied with your purchase, you can request a refund within 30 days of purchase. Please contact our customer support team for assistance.",
  },
]
</script>
