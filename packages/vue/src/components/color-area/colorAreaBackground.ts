import { Color, type ColorChannel } from '../../utils'

const rgbChannels = ['red', 'green', 'blue'] as const
const gradient = (direction: string, colors: string[]) => `linear-gradient(${direction}, ${colors.join(', ')})`
const gradientStops = (color: Color, channel: ColorChannel) => {
  const stops = channel === 'hue' ? [0, 60, 120, 180, 240, 300, 360] : [
    color.getChannelRange(channel).minValue,
    color.getChannelRange(channel).maxValue,
  ]
  return stops.map((stop) => color.withChannelValue(channel, stop).toString('rgb'))
}

export function colorAreaBackground(value: Color, x: ColorChannel, y: ColorChannel) {
  const color = value.withChannelValue('alpha', 1)
  if (rgbChannels.some((channel) => channel === x) && rgbChannels.some((channel) => channel === y)) {
    // RGB axes are independent; screen combines the two disjoint channels.
    const horizontal = gradient('to right', gradientStops(color.withChannelValue(y, 0), x))
    const vertical = gradient('to top', gradientStops(new Color(0, 0, 0), y))
    return { '--color-area-background': `${vertical}, ${horizontal}`, backgroundBlendMode: 'screen' }
  }

  const swap = y === 'hue' || (x !== 'hue' && x !== 'saturation')
  const [primary, overlay] = swap ? [y, x] : [x, y]
  const reference = color.withChannelValue(overlay, overlay === 'lightness' ? 50 : 100)
  const front = overlay === 'lightness' ? ['#000', 'transparent', '#fff'] : [
    overlay === 'saturation' ? color.withChannelValue('saturation', 0).toString('rgb') : '#000',
    'transparent',
  ]
  const base = gradient(swap ? 'to top' : 'to right', gradientStops(reference, primary))
  return { '--color-area-background': `${gradient(swap ? 'to right' : 'to top', front)}, ${base}` }
}
