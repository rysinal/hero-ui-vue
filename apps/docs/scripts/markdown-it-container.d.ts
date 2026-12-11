declare module 'markdown-it-container' {
  import type MarkdownIt from 'markdown-it'

  export default function container(md: MarkdownIt, name: string): void
}
