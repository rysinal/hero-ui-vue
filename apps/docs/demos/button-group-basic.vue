<template>
  <div class="demo-button-group-stack">
    <ButtonGroup>
      <Button>Merge pull request</Button>
      <Dropdown>
        <Dropdown.Trigger>
          <Button is-icon-only aria-label="More options">
            <ButtonGroupSeparator />
            <ChevronDown :size="16" />
          </Button>
        </Dropdown.Trigger>
        <Dropdown.Popover class="max-w-[290px]" placement="bottom" align="end">
          <Dropdown.Menu>
            <Dropdown.Item
              v-for="choice in mergeChoices"
              :key="choice.id"
              :value="choice.id"
              :text-value="choice.label"
              class="flex flex-col items-start gap-1"
            >
              <Label>{{ choice.label }}</Label>
              <Description>{{ choice.description }}</Description>
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>
    </ButtonGroup>

    <div class="demo-button-group-row">
      <ButtonGroup variant="tertiary">
        <Button>
          <GitFork :size="14" />
          Fork
          <Chip color="accent" size="sm" variant="soft">24</Chip>
        </Button>
        <Button is-icon-only aria-label="More fork options">
          <ButtonGroupSeparator />
          <ChevronDown :size="16" />
        </Button>
      </ButtonGroup>

      <ButtonGroup variant="tertiary">
        <Button is-icon-only aria-label="Show QR code">
          <QrCode :size="16" />
        </Button>
        <Button>
          <ButtonGroupSeparator />
          Scan to pay
        </Button>
      </ButtonGroup>

      <ButtonGroup variant="tertiary">
        <Button>
          <ThumbsUp :size="16" />
          <span class="text-xs font-semibold">2.4K</span>
        </Button>
        <Button is-icon-only aria-label="Dislike">
          <ButtonGroupSeparator />
          <ThumbsDown :size="16" />
        </Button>
      </ButtonGroup>

      <ButtonGroup variant="tertiary">
        <Button>
          <Star :size="14" />
          Star
        </Button>
        <Button class="px-2">
          <ButtonGroupSeparator />
          <Chip color="accent" size="sm" variant="soft">104</Chip>
        </Button>
      </ButtonGroup>

      <ButtonGroup variant="tertiary">
        <Button>
          <Pin :size="16" />
          Pinned
        </Button>
        <Button is-icon-only aria-label="More pin options">
          <ButtonGroupSeparator />
          <ChevronDown :size="16" />
        </Button>
      </ButtonGroup>
    </div>

    <ButtonGroup variant="tertiary">
      <Button>
        <ChevronLeft :size="16" />
        Previous
      </Button>
      <Button>
        <ButtonGroupSeparator />
        Next
        <ChevronRight :size="16" />
      </Button>
    </ButtonGroup>

    <ButtonGroup variant="tertiary">
      <Button><Image :size="16" /> Photos</Button>
      <Button><ButtonGroupSeparator /><Video :size="16" /> Videos</Button>
      <Button is-icon-only aria-label="More options"><ButtonGroupSeparator /><Ellipsis :size="16" /></Button>
    </ButtonGroup>

    <ButtonGroup variant="tertiary">
      <Button>Left</Button>
      <Button><ButtonGroupSeparator /> Center</Button>
      <Button><ButtonGroupSeparator /> Right</Button>
    </ButtonGroup>

    <ButtonGroup variant="tertiary">
      <Button is-icon-only aria-label="Align left"><AlignLeft :size="16" /></Button>
      <Button is-icon-only aria-label="Align center"><ButtonGroupSeparator /><AlignCenter :size="16" /></Button>
      <Button is-icon-only aria-label="Align right"><ButtonGroupSeparator /><AlignRight :size="16" /></Button>
      <Button is-icon-only aria-label="Justify"><ButtonGroupSeparator /><AlignJustify :size="16" /></Button>
    </ButtonGroup>
  </div>
</template>

<script setup lang="ts">
import {
  AlignCenter, AlignJustify, AlignLeft, AlignRight, ChevronDown, ChevronLeft, ChevronRight,
  Ellipsis, GitFork, Image, Pin, QrCode, Star, ThumbsDown, ThumbsUp, Video,
} from '@lucide/vue'
import { Button, ButtonGroup, ButtonGroupSeparator, Chip, Description, Dropdown, Label } from '@rysinal/heroui-vue'

const mergeChoices = [
  { id: 'merge', label: 'Create a merge commit', description: 'All commits from this branch will be added to the base branch' },
  { id: 'squash-and-merge', label: 'Squash and merge', description: 'The 14 commits from this branch will be combined into one commit in the base branch' },
  { id: 'rebase-and-merge', label: 'Rebase and merge', description: 'The 14 commits from this branch will be rebased and added to the base branch' },
]
</script>

<style lang="less">
.demo-button-group-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
  text-align: left;
}

.demo-button-group-row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 1rem 0.5rem;
  text-align: left;
}
</style>
