import { onBeforeUnmount } from 'vue'

const repeatDelay = 400
const repeatInterval = 60

export function useNumberFieldPress(step: () => void, isDisabled: () => boolean | undefined) {
  let timer: ReturnType<typeof setTimeout> | undefined

  const stop = () => {
    clearTimeout(timer)
    timer = undefined
    if (typeof window !== 'undefined') window.removeEventListener('blur', stop)
  }

  const repeat = () => {
    if (isDisabled()) {
      stop()
      return
    }
    step()
    timer = setTimeout(repeat, repeatInterval)
  }

  const start = (event: PointerEvent) => {
    if (event.button !== 0 || isDisabled()) return
    stop()
    step()
    timer = setTimeout(repeat, repeatDelay)
    window.addEventListener('blur', stop)
  }

  const click = (event: MouseEvent) => {
    // 指针按下时已经步进；键盘和程序触发的点击需要单独处理。
    if (event.detail === 0 && !isDisabled()) step()
  }

  onBeforeUnmount(stop)

  return { start, stop, click }
}
