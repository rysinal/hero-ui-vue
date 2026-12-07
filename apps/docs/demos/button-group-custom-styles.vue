<template>
  <ButtonGroup>
    <Button :class="buttonClass">Merge pull request</Button>
    <Dropdown>
      <Dropdown.Trigger>
        <Button :class="buttonClass" aria-label="Merge options" is-icon-only>
          <ButtonGroup.Separator /><ChevronDown :size="16" />
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Popover class="max-w-[290px] rounded-none!" placement="bottom" align="end">
        <Dropdown.Menu>
          <Dropdown.Item
            v-for="choice in choices" :key="choice.id" :value="choice.id" :text-value="choice.label"
            class="flex flex-col items-start gap-1 rounded-none!"
          >
            <Label>{{ choice.label }}</Label>
            <Description>{{ choice.description }}</Description>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  </ButtonGroup>
</template>

<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import { Button, ButtonGroup, Description, Dropdown, Label } from '@rysinal/heroui-vue'

const buttonClass = 'rounded-none! [--button-bg:#08872b]! [--button-bg-hover:#0fbf3e]! [--button-bg-pressed:#0fbf3e]!'
const choices = [
  { id: 'merge', label: 'Create a merge commit', description: 'All commits from this branch will be added to the base branch' },
  { id: 'squash-and-merge', label: 'Squash and merge', description: 'The 14 commits from this branch will be combined into one commit in the base branch' },
  { id: 'rebase-and-merge', label: 'Rebase and merge', description: 'The 14 commits from this branch will be rebased and added to the base branch' },
]
</script>
