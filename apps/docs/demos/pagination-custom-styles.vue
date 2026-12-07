<template>
  <Pagination class="justify-center!">
    <Pagination.Content class="gap-1 rounded-xl bg-default p-1!">
      <Pagination.Item>
        <Pagination.Previous :class="linkClass" :is-disabled="page === 1" aria-label="Previous page" @press="page--">
          <Pagination.PreviousIcon />
        </Pagination.Previous>
      </Pagination.Item>
      <Pagination.Item v-for="item in 3" :key="item">
        <Pagination.Link :class="item === page ? activeClass : linkClass" :is-active="item === page" @press="page = item">
          {{ item }}
        </Pagination.Link>
      </Pagination.Item>
      <Pagination.Item>
        <Pagination.Next :class="linkClass" :is-disabled="page === 3" aria-label="Next page" @press="page++">
          <Pagination.NextIcon />
        </Pagination.Next>
      </Pagination.Item>
    </Pagination.Content>
  </Pagination>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Pagination } from '@rysinal/heroui-vue'

const page = ref(2)
const linkClass = 'text-muted! hover:bg-surface! hover:text-foreground!'
const activeClass = 'bg-accent! text-accent-foreground! hover:bg-accent-hover!'
</script>
