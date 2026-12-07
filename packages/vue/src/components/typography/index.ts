import TypographyRoot from './Typography.vue'
import TypographyCode from './TypographyCode.vue'
import TypographyHeading from './TypographyHeading.vue'
import TypographyParagraph from './TypographyParagraph.vue'
import TypographyProse from './TypographyProse.vue'

export const Typography = Object.assign(TypographyRoot, {
  Root: TypographyRoot,
  Code: TypographyCode,
  Heading: TypographyHeading,
  Paragraph: TypographyParagraph,
  Prose: TypographyProse,
})

export { TypographyRoot, TypographyCode, TypographyHeading, TypographyParagraph, TypographyProse }
export type { TypographyProps, TypographyHeadingProps, TypographyParagraphProps } from './types'
