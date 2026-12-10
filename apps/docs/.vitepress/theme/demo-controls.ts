export type ControlValue = string | number | boolean | undefined
export type ControlValues = Record<string, ControlValue>

type EnumOptions = readonly string[] | { by: string; options: Record<string, readonly string[]> }
export type EnumControl = {
  type: 'enum'
  options: EnumOptions
  default?: string
  initial?: string
  distinctFrom?: string
  required?: boolean
}
export type DemoControl =
  | EnumControl
  | { type: 'boolean'; default?: boolean; initial?: boolean }
  | { type: 'number'; default?: number; initial: number; min: number; max: number; step: number }
export type DemoControls = Record<string, DemoControl>

const choice = (options: readonly string[], defaultValue?: string): EnumControl => ({ type: 'enum', options, default: defaultValue })
const bool = { type: 'boolean' } as const
const sizes = choice(['sm', 'md', 'lg'], 'md')
const fieldVariant = choice(['primary', 'secondary'], 'primary')
const statusColor = choice(['accent', 'default', 'success', 'warning', 'danger'], 'accent')
const percent = { type: 'number', initial: 60, min: 0, max: 100, step: 1 } as const
const validation = { isDisabled: bool, isInvalid: bool, isReadOnly: bool, isRequired: bool }
const firstDayOfWeek = choice(['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'])
const granularity = choice(['day', 'hour', 'minute', 'second'], 'day')
const swatchSizes = choice(['xs', 'sm', 'md', 'lg', 'xl'], 'md')
const shape = choice(['circle', 'square'], 'circle')
const colorSpace = (space: string) => choice(['rgb', 'hsl', 'hsb'], space)
const channels = { rgb: ['red', 'green', 'blue'], hsl: ['hue', 'saturation', 'lightness'], hsb: ['hue', 'saturation', 'brightness'] }
const colorChannels = (alpha: boolean): EnumControl => ({
  type: 'enum',
  options: {
    by: 'colorSpace',
    options: Object.fromEntries(Object.entries(channels).map(([space, names]) => [space, alpha ? [...names, 'alpha'] : names])),
  },
})

export const demoControls: Record<string, DemoControls> = {
  'button-basic': {
    variant: choice(['primary', 'secondary', 'tertiary', 'outline', 'ghost', 'danger', 'danger-soft'], 'primary'),
    size: sizes, isDisabled: bool, isPending: bool, fullWidth: bool,
  },
  'calendar-basic': { firstDayOfWeek, isDisabled: bool, isReadOnly: bool },
  'checkbox-basic': { variant: fieldVariant, isDisabled: bool, isIndeterminate: bool, isInvalid: bool },
  'color-area-basic': {
    colorSpace: { type: 'enum', options: ['rgb', 'hsl', 'hsb'], initial: 'rgb', required: true },
    xChannel: { ...colorChannels(false), distinctFrom: 'yChannel' },
    yChannel: { ...colorChannels(false), distinctFrom: 'xChannel' },
    isDisabled: bool, showDots: bool,
  },
  'color-field-basic': { colorSpace: colorSpace('rgb'), channel: colorChannels(true), ...validation },
  'color-slider-basic': { colorSpace: colorSpace('hsl'), channel: { ...colorChannels(true), initial: 'hue', required: true }, isDisabled: bool },
  'color-swatch-basic': { size: swatchSizes, shape },
  'color-swatch-picker-basic': { size: swatchSizes, variant: shape, layout: choice(['grid', 'stack'], 'grid') },
  'date-field-basic': { granularity, ...validation },
  'date-picker-basic': { granularity, ...validation },
  'date-range-picker-basic': validation,
  'input-basic': { variant: fieldVariant, disabled: bool },
  'meter-basic': { value: percent, color: statusColor, size: sizes },
  'number-field-basic': { variant: fieldVariant, isDisabled: bool, isInvalid: bool, isReadOnly: bool },
  'progress-bar-basic': { value: percent, color: statusColor, size: sizes, isIndeterminate: bool },
  'progress-circle-basic': { value: percent, color: statusColor, size: sizes, isIndeterminate: bool },
  'radio-group-basic': { variant: fieldVariant, orientation: choice(['vertical', 'horizontal'], 'vertical'), isDisabled: bool, isInvalid: bool },
  'range-calendar-basic': { firstDayOfWeek: { ...firstDayOfWeek, initial: 'mon' }, isDisabled: bool, isReadOnly: bool },
  'search-field-basic': { variant: fieldVariant, isDisabled: bool, isInvalid: bool },
  'spinner-basic': { color: choice(['accent', 'current', 'success', 'warning', 'danger'], 'accent'), size: choice(['sm', 'md', 'lg', 'xl'], 'md') },
  'switch-basic': { size: sizes, isDisabled: bool, isReadOnly: bool },
  'textarea-basic': { variant: fieldVariant, disabled: bool },
  'textfield-basic': { variant: fieldVariant, ...validation },
  'time-field-basic': { granularity: choice(['hour', 'minute', 'second'], 'minute'), ...validation },
  'toggle-button-basic': { variant: choice(['default', 'ghost'], 'default'), size: sizes, isDisabled: bool },
  'toggle-button-group-basic': { size: sizes, orientation: choice(['horizontal', 'vertical'], 'horizontal'), isDetached: bool, isDisabled: bool },
}

export const initialValues = (controls: DemoControls): ControlValues => Object.fromEntries(
  Object.entries(controls).map(([key, spec]) => [key, spec.initial ?? spec.default]),
)

export function enumChoices(control: EnumControl, values: ControlValues, filter = true): readonly string[] {
  const { options, distinctFrom } = control
  const items = 'by' in options ? options.options[String(values[options.by])] ?? [] : options
  return filter && distinctFrom ? items.filter((item) => item !== values[distinctFrom]) : items
}

export const isUnsettable = (control: EnumControl) => control.default === undefined && !control.required

export function updateValues(controls: DemoControls, values: ControlValues, name: string, value: ControlValue) {
  const next = { ...values, [name]: value }
  for (const [key, spec] of Object.entries(controls)) {
    if (spec.type !== 'enum' || next[key] === undefined) continue
    const options = enumChoices(spec, next)
    if (!options.includes(String(next[key]))) {
      next[key] = spec.default && options.includes(spec.default) ? spec.default : spec.required ? options[0] : undefined
    }
  }
  return next
}

export function changedProps(controls: DemoControls, values: ControlValues) {
  return Object.fromEntries(Object.entries(controls).flatMap(([key, spec]) => {
    const value = values[key]
    const fallback = spec.default ?? (spec.type === 'boolean' ? false : undefined)
    return value === undefined || value === fallback ? [] : [[key, value]]
  }))
}

export function renderDemoSource(code: string, values: ControlValues) {
  const attrs = Object.entries(values).map(([key, value]) => {
    const name = key.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`)
    if (value === true) return ` ${name}`
    if (typeof value === 'string') return ` ${name}="${value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`
    return ` :${name}="${value}"`
  }).join('')
  // This reserved binding is the only part of the SFC that belongs to the preview host.
  return decodeURI(code).replaceAll(' v-bind="$attrs"', attrs).trim()
}
