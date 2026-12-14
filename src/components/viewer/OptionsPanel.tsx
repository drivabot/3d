// DrivaBot - drivabot.com
// What the shown model may be shown with, only when it may: its choices (one value each, the first the default), its
// options (the parts it may carry: lib/occ.js option()) and its exploded view (lib/occ.js level()), all in the page's
// `?with=` list.

import { SegmentedControl, Switch } from '@mantine/core'
import type { ViewerState } from './viewer-tools'
import { PanelSection } from './PanelSection'
import { SettingRow } from './SettingRow'

// `gripper` -> Gripper, `camera-leds` -> Camera leds.
const label = (name: string) => name.charAt(0).toUpperCase() + name.slice(1).replaceAll('-', ' ')

export function OptionsPanel({ state, onToggle, onPick }: { state: ViewerState; onToggle: (word: string) => void; onPick: (choice: string, value: string) => void }) {
  const { choices, options, explodable, shown } = state
  if (choices.length === 0 && options.length === 0 && !explodable) return null
  const toggle = (word: string) => (
    <SettingRow key={word} label={label(word)}>
      <Switch size="xs" checked={shown.includes(word)} onChange={() => onToggle(word)} aria-label={label(word)} />
    </SettingRow>
  )
  return (
    <PanelSection value="options" title="Options">
      {choices.map(({ name, values }) => (
        <SettingRow key={name} label={label(name)}>
          <SegmentedControl size="xs" aria-label={label(name)} value={values.find((v) => shown.includes(v)) ?? values[0]}
            data={values.map((v) => ({ value: v, label: label(v) }))} onChange={(v) => onPick(name, v)} />
        </SettingRow>
      ))}
      {options.map(toggle)}
      {explodable && toggle('exploded')}
    </PanelSection>
  )
}
