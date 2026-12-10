export function formatProgressValue(
  value: number,
  percentage: number,
  options: Intl.NumberFormatOptions = { style: 'percent' },
) {
  return new Intl.NumberFormat(undefined, options).format(options.style === 'percent' ? percentage / 100 : value)
}
