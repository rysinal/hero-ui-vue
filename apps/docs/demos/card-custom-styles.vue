<template>
  <Card class="relative w-full max-w-md overflow-hidden! border border-accent/20 bg-linear-to-br from-accent/12 via-surface to-surface-secondary shadow-lg! shadow-accent/10 dark:border-accent/30 dark:from-accent/20 dark:via-surface dark:to-accent/8 dark:shadow-accent/5">
    <Card.Header class="relative gap-3">
      <span class="w-fit rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-accent dark:bg-accent/25 dark:text-accent-soft-foreground">
        Recommended
      </span>
      <div class="flex items-start gap-3">
        <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent dark:bg-accent/20 dark:text-accent-soft-foreground">
          <Star aria-hidden="true" class="size-5" />
        </div>
        <div class="flex flex-col gap-1">
          <Card.Title>Upgrade to Pro</Card.Title>
          <Card.Description>Unlock team workflows and insights built for growing products.</Card.Description>
        </div>
      </div>
    </Card.Header>
    <Card.Content class="relative">
      <ul class="m-0 flex list-none flex-col gap-2 p-0">
        <li v-for="feature in features" :key="feature" class="flex items-center gap-2 text-sm text-muted">
          <Check aria-hidden="true" class="size-4 shrink-0 text-accent" />{{ feature }}
        </li>
      </ul>
    </Card.Content>
    <Card.Footer class="relative flex-col! gap-2 sm:flex-row!">
      <Button class="w-full! shadow-md shadow-accent/20">Upgrade now</Button>
      <Button class="w-full!" variant="secondary">Compare plans</Button>
    </Card.Footer>
  </Card>
</template>

<script setup lang="ts">
import { Check, Star } from '@lucide/vue'
import { Button, Card } from '@rysinal/heroui-vue'

const features = [
  'Unlimited projects and collaborators',
  'Priority support with 24h response',
  'Advanced analytics and exports',
]
</script>
