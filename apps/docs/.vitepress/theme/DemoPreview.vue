<script setup lang="ts">
import { cloneVNode, computed, Fragment, h, isVNode, nextTick, ref, useId, useSlots, useTemplateRef, watch, type FunctionalComponent, type VNode } from 'vue'
import { Check, CodeXml, Copy, RotateCcw, SlidersHorizontal } from '@lucide/vue'
import { AntDesignContainer } from '@vitepress-demo-preview/component'
import { Label, ListBox, Select, Slider, Switch, ToggleButton, ToggleButtonGroup } from '@rysinal/heroui-vue'
import { changedProps, demoControls, enumChoices, initialValues, isUnsettable, renderDemoSource, updateValues, type ControlValue, type ControlValues, type EnumControl } from './demo-controls'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ code?: string; relativePath?: string }>()
const defaults = useSlots()
const controlId = useId()
const panel = useTemplateRef<HTMLElement>('panel')
const open = ref(false)
const sourceOpen = ref(false)
const copied = ref(false)
const controls = computed(() => demoControls[props.relativePath?.split('/').pop()?.replace(/\.vue$/, '') ?? ''])
const initial = computed(() => initialValues(controls.value ?? {}))
const values = ref<ControlValues>({ ...initial.value })
const activeProps = computed(() => changedProps(controls.value ?? {}, values.value))
const source = computed(() => controls.value ? renderDemoSource(props.code ?? '', activeProps.value) : '')
const isDirty = computed(() => Object.keys(initial.value).some((key) => initial.value[key] !== values.value[key]))
const inputs = computed(() => Object.entries(controls.value ?? {}).filter(([, control]) => control.type !== 'boolean'))
const toggles = computed(() => Object.entries(controls.value ?? {}).filter(([, control]) => control.type === 'boolean'))

watch(initial, (next) => {
  values.value = { ...next }
  open.value = false
})
watch(source, () => { copied.value = false })

function bindProps(node: VNode, values: ControlValues): VNode {
  if (typeof node.type === 'object' || typeof node.type === 'function') return cloneVNode(node, values)
  if (!Array.isArray(node.children)) return node
  const copy = cloneVNode(node)
  copy.children = node.children.map((child) => isVNode(child) ? bindProps(child, values) : child)
  return copy
}
const LiveDemo: FunctionalComponent<{ values: ControlValues }> = ({ values }) => h(
  Fragment, null, defaults.default?.().map((node) => bindProps(node, values)),
)

const unset = '__unset'
const labelFor = (name: string) => `${controlId}-${name}`
const selected = (name: string) => String(values.value[name] ?? unset)
const options = (control: EnumControl) => [
  ...(isUnsettable(control) ? [unset] : []), ...enumChoices(control, values.value),
]
const showSegmented = (control: EnumControl) => enumChoices(control, values.value, false).length + Number(isUnsettable(control)) <= 3
const optionLabel = (key: string) => key === unset ? 'Default' : key

function change(name: string, value: ControlValue) {
  values.value = updateValues(controls.value ?? {}, values.value, name, value === unset ? undefined : value)
}

async function reset(event: MouseEvent) {
  const restoreFocus = document.activeElement === event.currentTarget
  values.value = { ...initial.value }
  await nextTick()
  if (restoreFocus) panel.value?.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]')?.focus()
}

async function copySource() {
  await navigator.clipboard.writeText(source.value)
  copied.value = true
}
</script>

<template>
  <AntDesignContainer v-if="!controls" v-bind="$attrs" :code="props.code" :relative-path="props.relativePath">
    <slot />
  </AntDesignContainer>
  <div v-else class="vp-raw demo-controls-frame">
    <div class="demo-controls-stage" :data-open="open || undefined">
      <div class="demo-controls-preview"><LiveDemo :values="activeProps" /></div>
      <div :id="controlId" ref="panel" aria-label="Controls" class="demo-controls-panel" :inert="!open" role="group">
        <button type="button" class="demo-reset" :disabled="!isDirty" @click="reset">
          <RotateCcw :size="14" /> Reset
        </button>
        <template v-for="[name, control] in inputs" :key="name">
          <div v-if="control.type === 'enum' && showSegmented(control)" class="flex flex-col gap-2">
            <span :id="labelFor(name)" class="demo-control-label">{{ name }}</span>
            <ToggleButtonGroup
              :aria-labelledby="labelFor(name)" :model-value="[selected(name)]" class="demo-segmented"
              disallow-empty-selection full-width selection-mode="single" size="sm"
              @update:model-value="(keys) => change(name, keys[0]?.toString())"
            >
              <ToggleButton v-for="option in options(control)" :key="option" :id="option">{{ optionLabel(option) }}</ToggleButton>
            </ToggleButtonGroup>
          </div>
          <Select
            v-else-if="control.type === 'enum'" :model-value="selected(name)" variant="secondary" class="gap-2"
            @update:model-value="(key) => key != null && change(name, String(key))"
          >
            <Label class="demo-control-label">{{ name }}</Label>
            <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item v-for="option in options(control)" :id="option" :key="option" :text-value="optionLabel(option)">
                  {{ optionLabel(option) }}<ListBox.ItemIndicator />
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
          </Select>
          <Slider
            v-else-if="control.type === 'number'" class="gap-2" :min-value="control.min" :max-value="control.max" :step="control.step"
            :model-value="Number(values[name] ?? control.initial)"
            @update:model-value="(value) => change(name, Array.isArray(value) ? value[0] : value)"
          >
            <Label class="demo-control-label">{{ name }}</Label><Slider.Output class="font-mono text-xs" />
            <Slider.Track><Slider.Fill /><Slider.Thumb /></Slider.Track>
          </Slider>
        </template>
        <div v-if="toggles.length" class="flex flex-col gap-3">
          <Switch v-for="[name] in toggles" :key="name" size="sm" class="w-full" :model-value="values[name] === true" @update:model-value="(value) => change(name, value)">
            <Switch.Content class="flex w-full justify-between">
              <span class="demo-control-label">{{ name }}</span>
              <Switch.Control><Switch.Thumb /></Switch.Control>
            </Switch.Content>
          </Switch>
        </div>
      </div>
      <button
        type="button" class="demo-controls-toggle" :aria-label="open ? 'Hide controls' : 'Show controls'"
        :title="open ? 'Hide controls' : 'Show controls'" :aria-controls="controlId" :aria-expanded="open"
        @click="open = !open"
      ><SlidersHorizontal :size="16" /></button>
    </div>
    <div class="demo-controls-toolbar">
      <button type="button" :aria-label="copied ? 'Copied' : 'Copy code'" :title="copied ? 'Copied' : 'Copy code'" @click="copySource">
        <Check v-if="copied" :size="16" /><Copy v-else :size="16" />
      </button>
      <button type="button" aria-label="View code" title="View code" :aria-expanded="sourceOpen" :aria-controls="`${controlId}-source`" @click="sourceOpen = !sourceOpen">
        <CodeXml :size="16" />
      </button>
    </div>
    <pre v-show="sourceOpen" :id="`${controlId}-source`" class="demo-controls-source"><code>{{ source }}</code></pre>
  </div>
</template>

<style src="./demo-controls.css" scoped></style>
