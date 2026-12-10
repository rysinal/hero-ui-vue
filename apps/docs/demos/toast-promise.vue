<template>
  <div class="flex h-full max-w-2xl flex-col items-center justify-center gap-8">
    <div class="w-full space-y-3">
      <h3 class="text-center text-sm font-medium">Using toast.promise()</h3>
      <div class="flex w-full flex-wrap items-center justify-center gap-4">
        <Button size="sm" variant="secondary" @click="showUpload">Upload file</Button>
        <Button size="sm" variant="secondary" @click="showFailure">Create event (error)</Button>
        <Button size="sm" variant="secondary" @click="showRandom">Save data (random)</Button>
        <Button size="sm" variant="secondary" @click="showUser">Fetch user</Button>
      </div>
    </div>
    <div class="w-full space-y-3">
      <h3 class="text-center text-sm font-medium">Manual Loading State</h3>
      <div class="flex w-full flex-wrap items-center justify-center gap-4">
        <Button
          v-for="step in manualExamples"
          :key="step.label"
          size="sm"
          variant="secondary"
          @click="showManual(step)"
        >{{ step.label }}</Button>
      </div>
    </div>
    <ToastRegion :queue="toast.getQueue()" />
  </div>
</template>

<script setup lang="ts">
import { Button, ToastQueue, createToast, type ToastVariant } from '@rysinal/heroui-vue'
import ToastRegion from './toast-region.vue'

const toast = createToast(new ToastQueue())
const uploadFile = () =>
  new Promise<{ filename: string; size: number }>((resolve) => {
    setTimeout(() => resolve({ filename: 'document.pdf', size: 1024 }), 2000)
  })

const createEvent = () =>
  new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error('Network error. Please try again.')), 2000)
  })

const saveData = () =>
  new Promise<{ count: number }>((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.5) resolve({ count: 42 })
      else reject(new Error('Failed to save data'))
    }, 2000)
  })

const showUpload = () =>
  toast.promise(uploadFile(), {
    error: 'Failed to upload file',
    loading: 'Uploading file...',
    success: (data) => `File ${data.filename} uploaded (${data.size}KB)`,
  })

const showFailure = () =>
  toast.promise(createEvent(), {
    error: (error) => error.message,
    loading: 'Creating event...',
    success: 'Event created',
  })

const showRandom = () =>
  toast.promise(saveData(), {
    error: (error) => error.message,
    loading: 'Saving changes...',
    success: (data) => `Saved ${data.count} items`,
  })

const showUser = () => toast.promise(
  new Promise<string>((resolve) => setTimeout(() => resolve('John Doe'), 2000)),
  { error: 'Failed to fetch user', loading: 'Loading user...', success: (name) => `Welcome back, ${name}!` },
)

const manualExamples: Array<{ label: string; loading: string; title: string; description: string; variant: ToastVariant; delay: number }> = [
  { delay: 3000, description: 'Your file has been uploaded successfully', label: 'Upload with loading', loading: 'Uploading file...', title: 'File uploaded', variant: 'success' },
  { delay: 2500, description: 'Your payment has been processed successfully', label: 'Payment processing', loading: 'Processing payment...', title: 'Payment processed', variant: 'success' },
  { delay: 2000, description: 'Please try again', label: 'Loading to error', loading: 'Saving changes...', title: 'Failed to save', variant: 'danger' },
]

const showManual = (step: typeof manualExamples[number]) => {
  const id = toast(step.loading, { isLoading: true, timeout: 0 })
  setTimeout(() => toast.update(id, step.title, { description: step.description, variant: step.variant }), step.delay)
}
</script>
