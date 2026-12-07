<template>
  <Button variant="secondary" @pointerdown="startPointerRipple" @click="startKeyboardRipple">
    <span aria-hidden="true" class="ripple-clip">
      <span
        v-for="wave in waves" :key="wave.id" class="ripple-wave" :style="wave.style"
        @animationend="waves = waves.filter((item) => item.id !== wave.id)"
      />
    </span>
    Click me
  </Button>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@rysinal/heroui-vue'

const waves = ref<{ id: number; style: { left: string; top: string; width: string; height: string } }[]>([])
let sequence = 0

function startRipple(event: MouseEvent, fromPointer: boolean) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { left, top, width, height } = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const x = fromPointer ? event.clientX - left : width / 2
  const y = fromPointer ? event.clientY - top : height / 2
  const size = 2 * Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  waves.value.push({ id: sequence++, style: { left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px` } })
}

function startPointerRipple(event: PointerEvent) { if (event.button === 0) startRipple(event, true) }
function startKeyboardRipple(event: MouseEvent) { if (event.detail === 0) startRipple(event, false) }
</script>

<style scoped>
.ripple-clip {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  pointer-events: none;
}
.ripple-wave {
  position: absolute;
  border-radius: 50%;
  background: currentColor;
  animation: ripple 500ms var(--ease-out, ease-out) both;
}
@keyframes ripple {
  from { opacity: 0.18; transform: translate(-50%, -50%) scale(0); }
  to { opacity: 0; transform: translate(-50%, -50%) scale(1); }
}
</style>
