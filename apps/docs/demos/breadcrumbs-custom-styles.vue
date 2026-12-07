<template>
  <Breadcrumbs class="rounded-lg bg-default-soft px-3! py-2!">
    <BreadcrumbsItem class="text-muted hover:text-accent!" href="#">Home</BreadcrumbsItem>
    <BreadcrumbsItem class="text-muted hover:text-accent!" href="#">Products</BreadcrumbsItem>
    <BreadcrumbsItem class="font-medium text-foreground!">Laptop</BreadcrumbsItem>
  </Breadcrumbs>
</template>

<script setup lang="ts">
import { Breadcrumbs, BreadcrumbsItem } from '@rysinal/heroui-vue'
</script>
