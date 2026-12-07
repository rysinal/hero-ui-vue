import { tv, type VariantProps } from 'tailwind-variants'

export const typographyVariants = tv({
  slots: { base: 'typography', prose: 'typography-prose' },
  defaultVariants: { align: 'start', color: 'default', type: 'body' },
  variants: {
    align: {
      start: 'typography--align-start',
      center: 'typography--align-center',
      end: 'typography--align-end',
      justify: 'typography--align-justify',
    },
    color: { default: 'typography--color-default', muted: 'typography--color-muted' },
    truncate: { true: 'typography--truncate' },
    type: {
      body: 'typography--body',
      'body-sm': 'typography--body-sm',
      'body-xs': 'typography--body-xs',
      code: 'typography--code',
      h1: 'typography--h1',
      h2: 'typography--h2',
      h3: 'typography--h3',
      h4: 'typography--h4',
      h5: 'typography--h5',
      h6: 'typography--h6',
    },
    weight: {
      normal: 'typography--weight-normal',
      medium: 'typography--weight-medium',
      semibold: 'typography--weight-semibold',
      bold: 'typography--weight-bold',
    },
  },
})

export type TypographyVariants = VariantProps<typeof typographyVariants>
