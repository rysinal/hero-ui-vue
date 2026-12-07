import type { TypographyVariants } from '@rysinal/heroui-vue-styles'

export interface TypographyProps {
  align?: TypographyVariants['align']
  as?: string
  asChild?: boolean
  class?: string
  color?: TypographyVariants['color']
  truncate?: boolean
  type?: TypographyVariants['type']
  weight?: TypographyVariants['weight']
}

export interface TypographyHeadingProps extends Omit<TypographyProps, 'type'> {
  level?: 1 | 2 | 3 | 4 | 5 | 6
}

export interface TypographyParagraphProps extends Omit<TypographyProps, 'type'> {
  size?: 'base' | 'sm' | 'xs'
}
