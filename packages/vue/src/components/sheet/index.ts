import SheetRoot from './Sheet.vue'
import SheetBackdrop from './SheetBackdrop.vue'
import SheetClose from './SheetClose.vue'
import SheetCloseTrigger from './SheetCloseTrigger.vue'
import SheetContent from './SheetContent.vue'
import SheetDialog from './SheetDialog.vue'
import SheetHandle from './SheetHandle.vue'
import SheetHeading from './SheetHeading.vue'
import SheetTrigger from './SheetTrigger.vue'
import { SheetBody, SheetFooter, SheetHeader, SheetNestedRoot } from './parts'

export const Sheet = Object.assign(SheetRoot, {
  Root: SheetRoot,
  Backdrop: SheetBackdrop,
  Body: SheetBody,
  Close: SheetClose,
  CloseTrigger: SheetCloseTrigger,
  Content: SheetContent,
  Dialog: SheetDialog,
  Footer: SheetFooter,
  Handle: SheetHandle,
  Header: SheetHeader,
  Heading: SheetHeading,
  NestedRoot: SheetNestedRoot,
  Trigger: SheetTrigger,
})

export {
  SheetRoot, SheetBackdrop, SheetBody, SheetClose, SheetCloseTrigger, SheetContent, SheetDialog,
  SheetFooter, SheetHandle, SheetHeader, SheetHeading, SheetNestedRoot, SheetTrigger,
}
export type { SheetProps, SheetBackdropVariant, SheetPlacement, SheetRenderState, SheetSnapPoint } from './context'
