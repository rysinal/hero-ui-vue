<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { Primitive } from 'radix-vue'
import { composeTwClasses } from '../../utils'
import { AVATAR_CONTEXT_KEY } from './context'

interface AvatarImageProps {
  alt?: string
  asChild?: boolean
  class?: string
  src?: string
  srcset?: string
  sizes?: string
  crossorigin?: 'anonymous' | 'use-credentials'
  loading?: 'eager' | 'lazy'
}

const props = defineProps<AvatarImageProps>()
const emit = defineEmits<{
  error: [event: Event]
  load: [event: Event]
}>()

const avatarContext = inject(AVATAR_CONTEXT_KEY, null)
const image = useTemplateRef<InstanceType<typeof Primitive>>('image')
const status = shallowRef<'loading' | 'loaded' | 'error'>('loading')
const imageClass = computed(() =>
  composeTwClasses(props.class, avatarContext?.slots.value.image()),
)

function setStatus(next: typeof status.value) {
  status.value = next
  if (avatarContext) avatarContext.imageLoaded.value = next === 'loaded'
}

watch(() => [props.src, props.srcset, props.sizes], () => setStatus('loading'))
onMounted(() => {
  const element = image.value?.$el
  if (element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0) {
    setStatus('loaded')
  }
})
onBeforeUnmount(() => setStatus('loading'))

const handleLoad = (event: Event) => {
  setStatus('loaded')
  emit('load', event)
}

const handleError = (event: Event) => {
  setStatus('error')
  emit('error', event)
}
</script>

<template>
  <Primitive
    v-if="props.src && status !== 'error'"
    ref="image"
    :alt="props.alt"
    :aria-hidden="status !== 'loaded' || undefined"
    :as-child="props.asChild"
    :class="imageClass"
    :crossorigin="props.crossorigin"
    :loading="props.loading"
    :sizes="props.sizes"
    :src="props.src"
    :srcset="props.srcset"
    :style="status === 'loading' ? { opacity: 0 } : undefined"
    as="img"
    data-slot="avatar-image"
    @error="handleError"
    @load="handleLoad"
  >
    <slot v-if="props.asChild" />
  </Primitive>
</template>
