// ComboBox carries the dot-notation parts (ComboBox.InputGroup, ...)
// while every part stays available as a flat export below.
export { ComboBoxNamespace as ComboBox } from './namespace'
export { default as ComboBoxRoot } from './ComboBox.vue'
export { default as ComboBoxInputGroup } from './ComboBoxInputGroup.vue'
export { default as ComboBoxPopover } from './ComboBoxPopover.vue'
export { default as ComboBoxTrigger } from './ComboBoxTrigger.vue'
export { default as ComboBoxValue } from './ComboBoxValue.vue'
export type { ComboBoxKey, ComboBoxSelection, ComboBoxValidate, ComboBoxValidationValue } from './context'
