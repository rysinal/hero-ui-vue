import type { ColorChannel, ColorFormat } from '@rysinal/heroui-vue'

export const swatchColors = [
  '#F43F5E',
  '#D946EF',
  '#8B5CF6',
  '#3B82F6',
  '#06B6D4',
  '#10B981',
  '#84CC16',
]

export const pickerPresets = [
  '#EF4444', '#F97316', '#EAB308', '#22C55E', '#06B6D4', '#3B82F6', '#8B5CF6', '#EC4899', '#F43F5E',
]

export type ColorSpace = Exclude<ColorFormat, 'hex'>

export const channelsBySpace: Record<ColorSpace, ColorChannel[]> = {
  hsb: ['hue', 'saturation', 'brightness'],
  hsl: ['hue', 'saturation', 'lightness'],
  rgb: ['red', 'green', 'blue'],
}
