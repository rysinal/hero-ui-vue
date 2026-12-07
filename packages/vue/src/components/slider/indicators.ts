import { dataAttr } from '../../utils'
import type { SliderContextValue } from './context'

export function decimalPlaces(value: number) {
  const [coefficient, exponent = '0'] = String(value).split('e')
  return Math.max(0, (coefficient?.split('.')[1]?.length ?? 0) - Number(exponent))
}

export function stepValues(min: number, max: number, step: number) {
  if (!Number.isFinite(min) || !Number.isFinite(max) || !Number.isFinite(step) || max < min || step <= 0) return []

  const intervals = (max - min) / step
  const count = Math.floor(intervals + Number.EPSILON * Math.max(1, intervals) * 4) + 1
  if (!Number.isFinite(count) || count > 1000) return []

  const precision = Math.min(100, Math.max(decimalPlaces(min), decimalPlaces(step)))
  return Array.from({ length: count }, (_, index) =>
    Math.min(max, Number((min + index * step).toFixed(precision))),
  )
}

export function indicatorAttrs(context: SliderContextValue, value: number) {
  const { min, max } = context.bounds.value
  const { isDisabled, orientation, values } = context.state.value
  const start = values.length > 1 ? Math.min(...values) : min
  const end = Math.max(...values)
  const offset = min === max ? 0 : (value - min) / (max - min) * 100
  return {
    'data-disabled': dataAttr(isDisabled),
    'data-filled': dataAttr(value >= start && value <= end),
    'data-value': value,
    style: { [orientation === 'vertical' ? 'bottom' : 'insetInlineStart']: `${offset}%` },
  }
}
