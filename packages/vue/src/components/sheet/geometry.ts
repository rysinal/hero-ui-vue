import type { SheetPlacement, SheetSnapPoint } from './context'

const VELOCITY = 0.4
const DISMISS_FRACTION = 0.25

export const isVerticalSheet = (placement: SheetPlacement) => placement === 'bottom' || placement === 'top'
export const startsAtLeadingEdge = (placement: SheetPlacement) => placement === 'top' || placement === 'left'

export function normalizeSnapPoints(points: SheetSnapPoint[] = []) {
  const last = points.at(-1)
  return last === 1 || last === '1' || last === '100%' ? points.slice(0, -1) : points
}

export function sheetStops(sizes: number[], panel: number, inset: number) {
  const partial = [...new Set(sizes.filter((value) => value > 0 && value < panel))]
  return [...partial.sort((left, right) => left - right), panel + inset]
}

export function sheetOffset(reveal: number, maximum: number, fromLeadingEdge: boolean) {
  return fromLeadingEdge ? maximum - reveal : reveal
}

export function sheetFade(reveal: number, stops: number[]) {
  const end = stops.at(-1) ?? 0
  const start = stops.at(-2) ?? 0
  return end > start ? Math.min(1, Math.max(0, (reveal - start) / (end - start))) : 1
}

export function releaseSheet({ stops, start, reveal, velocity, dismissable }: {
  stops: number[]
  start: number
  reveal: number
  velocity: number
  dismissable: boolean
}) {
  if (stops.length === 0) return start
  const first = stops[0]!
  if (dismissable && reveal < first && (reveal <= first * (1 - DISMISS_FRACTION) || velocity < -VELOCITY)) {
    return 0
  }
  if (velocity > VELOCITY) return stops.find((point) => point > reveal + 0.5) ?? stops.at(-1)!
  if (velocity < -VELOCITY) return stops.filter((point) => point < reveal - 0.5).at(-1) ?? first
  return stops.reduce((best, point) => Math.abs(point - reveal) < Math.abs(best - reveal) ? point : best)
}

// 释放拖拽复用上游的曲线，横向和纵向只改变滚动轴。
export function sheetEase(time: number) {
  let t = time
  for (let index = 0; index < 8; index += 1) {
    const error = ((1.96 * t - 1.92) * t + 0.96) * t - time
    const slope = (5.88 * t - 3.84) * t + 0.96
    if (Math.abs(error) < 0.0001 || !slope) break
    t = Math.min(1, Math.max(0, t - error / slope))
  }
  return ((0.16 * t - 1.32) * t + 2.16) * t
}
