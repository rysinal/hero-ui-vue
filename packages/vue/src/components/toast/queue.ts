import { shallowReactive } from 'vue'
import { DEFAULT_TOAST_TIMEOUT } from './constants'

export type ToastVariant = 'default' | 'accent' | 'success' | 'warning' | 'danger'

export interface ToastContentValue {
  title?: string
  description?: string
  variant?: ToastVariant
  isLoading?: boolean
  /** Label and handler for the optional action button. */
  action?: { label: string; onPress?: () => void }
}

export interface ToastOptions extends Omit<ToastContentValue, 'title'> {
  /** Milliseconds before auto-dismiss. Pass 0 to keep it until closed. */
  timeout?: number
  onClose?: () => void
}

export interface QueuedToast extends ToastContentValue {
  key: string
  timeout: number
  onClose?: () => void
}

export interface ToastPromiseOptions<T = unknown> {
  loading: string
  success: string | ((data: T) => string)
  error: string | ((error: Error) => string)
}

export interface ToastQueueOptions {
  /** How many toasts stay expanded; the rest stack behind them. */
  maxVisibleToasts?: number
}

let nextId = 0
const manualPause = Symbol('manual toast pause')

/**
 * A standalone toast queue. It is plain reactive state rather than a
 * composable, so `toast(...)` can be called from anywhere — event handlers,
 * stores, plain modules — the way React's exported queue is.
 */
export class ToastQueue {
  readonly toasts = shallowReactive<QueuedToast[]>([])
  readonly maxVisibleToasts: number | undefined

  private timers = new Map<string, ReturnType<typeof setTimeout>>()
  private remaining = new Map<string, number>()
  private startedAt = new Map<string, number>()
  private suspensions = new Set<symbol>()

  constructor(options?: ToastQueueOptions) {
    this.maxVisibleToasts = options?.maxVisibleToasts
  }

  add(content: ToastContentValue, options?: ToastOptions): string {
    const key = `heroui-toast-${(nextId += 1)}`
    const timeout = options?.timeout ?? DEFAULT_TOAST_TIMEOUT

    this.toasts.push({ ...content, key, onClose: options?.onClose, timeout })
    this.startCountdown(key, timeout)

    return key
  }

  update(key: string, content: ToastContentValue, options?: Pick<ToastOptions, 'onClose' | 'timeout'>): boolean {
    const index = this.toasts.findIndex((toast) => toast.key === key)
    const previous = this.toasts[index]
    if (!previous) return false

    const timeout = options?.timeout ?? previous.timeout
    const onClose = options && 'onClose' in options ? options.onClose : previous.onClose
    this.toasts[index] = { ...content, key, onClose, timeout }
    if (options?.timeout !== undefined) {
      this.clearTimer(key)
      this.startCountdown(key, timeout)
    }
    return true
  }

  close(key: string): void {
    const index = this.toasts.findIndex((toast) => toast.key === key)
    if (index === -1) return

    const [removed] = this.toasts.splice(index, 1)
    this.clearTimer(key)
    removed?.onClose?.()
  }

  clear(): void {
    const keys = this.toasts.map((toast) => toast.key)
    for (const key of keys) this.close(key)
  }

  private startCountdown(key: string, timeout: number) {
    if (timeout <= 0) return
    if (this.suspensions.size) this.remaining.set(key, timeout)
    else this.scheduleClose(key, timeout)
  }

  /** Freezes the countdown, e.g. while the pointer is over the region. */
  pauseAll(reason = manualPause): void {
    const alreadyPaused = this.suspensions.size > 0
    this.suspensions.add(reason)
    if (alreadyPaused) return
    const now = Date.now()
    for (const [key, timer] of this.timers) {
      clearTimeout(timer)
      const started = this.startedAt.get(key) ?? now
      const left = (this.remaining.get(key) ?? 0) - (now - started)
      this.remaining.set(key, Math.max(0, left))
    }
    this.timers.clear()
  }

  resumeAll(reason = manualPause): void {
    if (!this.suspensions.delete(reason) || this.suspensions.size) return
    for (const [key, left] of this.remaining) {
      if (left > 0) this.scheduleClose(key, left)
      else this.close(key)
    }
  }

  private scheduleClose(key: string, timeout: number) {
    this.remaining.set(key, timeout)
    this.startedAt.set(key, Date.now())
    this.timers.set(
      key,
      setTimeout(() => this.close(key), timeout),
    )
  }

  private clearTimer(key: string) {
    const timer = this.timers.get(key)
    if (timer) clearTimeout(timer)
    this.timers.delete(key)
    this.remaining.delete(key)
    this.startedAt.delete(key)
  }
}

export interface ToastFunction {
  (message: string, options?: ToastOptions): string
  update: (key: string, message: string, options?: ToastOptions) => string
  success: (message: string, options?: Omit<ToastOptions, 'variant'>) => string
  danger: (message: string, options?: Omit<ToastOptions, 'variant'>) => string
  info: (message: string, options?: Omit<ToastOptions, 'variant'>) => string
  warning: (message: string, options?: Omit<ToastOptions, 'variant'>) => string
  promise: <T>(
    promise: Promise<T> | (() => Promise<T>),
    options: ToastPromiseOptions<T>,
  ) => string
  close: (key: string) => void
  clear: () => void
  pauseAll: () => void
  resumeAll: () => void
  getQueue: () => ToastQueue
}

export const createToast = (queue: ToastQueue): ToastFunction => {
  const createContent = (message: string, options?: ToastOptions): ToastContentValue => ({
    action: options?.action,
    description: options?.description,
    isLoading: options?.isLoading,
    title: message,
    variant: options?.variant ?? 'default',
  })
  const toastFn = ((message: string, options?: ToastOptions) => queue.add(createContent(message, options), options)) as ToastFunction

  toastFn.update = (key, message, options) => {
    const content = createContent(message, options)
    return queue.update(key, content, options) ? key : queue.add(content, options)
  }
  toastFn.success = (message, options) => toastFn(message, { ...options, variant: 'success' })
  toastFn.danger = (message, options) => toastFn(message, { ...options, variant: 'danger' })
  toastFn.info = (message, options) => toastFn(message, { ...options, variant: 'accent' })
  toastFn.warning = (message, options) => toastFn(message, { ...options, variant: 'warning' })

  toastFn.promise = (promise, options) => {
    const running = typeof promise === 'function' ? promise() : promise
    // 保留同一个通知节点与它的焦点；从完成时才开始计时。
    const loadingKey = queue.add({ isLoading: true, title: options.loading }, { timeout: 0 })

    void running
      .then((data) => {
        toastFn.update(
          loadingKey,
          typeof options.success === 'function' ? options.success(data) : options.success,
          { timeout: DEFAULT_TOAST_TIMEOUT, variant: 'success' },
        )
      })
      .catch((error: Error) => {
        toastFn.update(
          loadingKey,
          typeof options.error === 'function' ? options.error(error) : options.error,
          { timeout: DEFAULT_TOAST_TIMEOUT, variant: 'danger' },
        )
      })

    return loadingKey
  }

  toastFn.close = (key) => queue.close(key)
  toastFn.clear = () => queue.clear()
  toastFn.pauseAll = () => queue.pauseAll()
  toastFn.resumeAll = () => queue.resumeAll()
  toastFn.getQueue = () => queue

  return toastFn
}

/** The queue used when no custom one is supplied. */
export const globalToastQueue = new ToastQueue()

export const toast = createToast(globalToastQueue)
