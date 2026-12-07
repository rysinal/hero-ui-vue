import type { ListBoxKey } from './context'

export interface VirtualRow {
  id: ListBoxKey
  isDisabled?: boolean
  textValue?: string
}
