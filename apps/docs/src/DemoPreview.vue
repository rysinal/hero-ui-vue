<script setup lang="ts">
import { computed, nextTick, shallowRef, useId, useTemplateRef, watch, type Component } from 'vue'
import { RotateCcw, SlidersHorizontal } from '@lucide/vue'
import { Label, ListBox, Select, Slider, Switch, ToggleButton, ToggleButtonGroup } from '@rysinal/heroui-vue'
import { changedProps, demoControls, enumChoices, initialValues, isUnsettable, renderDemoSource, updateValues, type ControlValue, type ControlValues, type EnumControl } from './demo-controls'
import CodePanel from './CodePanel.vue'
import { useDocsI18n } from './i18n'

const props = defineProps<{ id: string; code: string; html: string; demo: Component }>()
const { msg } = useDocsI18n()
const controlId = useId()
const panel = useTemplateRef<HTMLElement>('panel')
const open = shallowRef(false)
const controls = computed(() => demoControls[props.id])
const initial = computed(() => initialValues(controls.value ?? {}))
const values = shallowRef<ControlValues>({ ...initial.value })
const activeProps = computed(() => changedProps(controls.value ?? {}, values.value))
const samples = computed(() => [{
  title: 'Vue',
  source: renderDemoSource(props.code, activeProps.value),
  html: Object.keys(activeProps.value).length ? '' : props.html,
}])
const isDirty = computed(() => Object.keys(initial.value).some((key) => initial.value[key] !== values.value[key]))
const inputs = computed(() => Object.entries(controls.value ?? {}).filter(([, control]) => control.type !== 'boolean'))
const toggles = computed(() => Object.entries(controls.value ?? {}).filter(([, control]) => control.type === 'boolean'))

watch(initial, (next) => {
  values.value = { ...next }
  open.value = false
})

const unset = '__unset'
const labelFor = (name: string) => `${controlId}-${name}`
const selected = (name: string) => String(values.value[name] ?? unset)
const options = (control: EnumControl) => [
  ...(isUnsettable(control) ? [unset] : []), ...enumChoices(control, values.value),
]
const showSegmented = (control: EnumControl) => enumChoices(control, values.value, false).length + Number(isUnsettable(control)) <= 3
const optionLabel = (key: string) => key === unset ? msg.value.default : key

function change(name: string, value: ControlValue) {
  values.value = updateValues(controls.value ?? {}, values.value, name, value === unset ? undefined : value)
}

async function reset(event: MouseEvent) {
  const restoreFocus = document.activeElement === event.currentTarget
  values.value = { ...initial.value }
  await nextTick()
  if (restoreFocus) panel.value?.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]')?.focus()
}

</script>

<template>
  <section class="demo-controls-frame" :data-docs-demo="props.id" :aria-label="msg.example">
    <div class="demo-controls-stage" :data-open="open || undefined">
      <div class="demo-controls-preview"><component :is="props.demo" v-bind="activeProps" /></div>
      <div v-if="controls" :id="controlId" ref="panel" :aria-label="msg.controls" class="demo-controls-panel" :inert="!open" role="group">
        <button type="button" class="demo-reset" :disabled="!isDirty" @click="reset">
          <RotateCcw :size="14" /> {{ msg.reset }}
        </button>
        <template v-for="[name, control] in inputs" :key="name">
          <div v-if="control.type === 'enum' && showSegmented(control)" class="flex flex-col gap-2">
            <span :id="labelFor(name)" class="demo-control-label">{{ name }}</span>
            <ToggleButtonGroup
              :aria-labelledby="labelFor(name)" :model-value="[selected(name)]" class="demo-segmented"
              disallow-empty-selection full-width selection-mode="single" size="sm"
              @update:model-value="(keys) => change(name, keys[0]?.toString())"
            >
              <ToggleButton v-for="option in options(control)" :id="option" :key="option">{{ optionLabel(option) }}</ToggleButton>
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
        v-if="controls" type="button" class="demo-controls-toggle" :aria-label="open ? msg.hideControls : msg.showControls"
        :title="open ? msg.hideControls : msg.showControls" :aria-controls="controlId" :aria-expanded="open"
        @click="open = !open"
      ><SlidersHorizontal :size="16" /></button>
    </div>
    <CodePanel :samples="samples" collapsible />
  </section>
</template>

<style src="./demo-controls.css" scoped></style>
