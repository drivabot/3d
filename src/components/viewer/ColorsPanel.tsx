// DrivaBot - drivabot.com
// The printed parts' colors: one for all of them, one per part of the shown model, in the address (the stage's
// onPaint), written once a pick ends.

import { ActionIcon, ColorInput, Tooltip } from '@mantine/core'
import { IconRotate } from '@tabler/icons-react'
import type { ViewerState } from './viewer-tools'
import { PanelSection } from './PanelSection'
import { SettingRow } from './SettingRow'

export function ColorsPanel({ state, onPaint }: { state: ViewerState; onPaint: (part: string, color: string | null) => void }) {
  const { printed, paints, printedColor } = state
  if (printed.length === 0) return null
  const row = (key: string, label: string, fallback: string) => (
    <SettingRow key={key} label={label}>
      <ColorInput key={paints[key] ?? fallback} size="xs" w={104} format="hex" defaultValue={paints[key] ?? fallback}
        aria-label={label} onChangeEnd={(color) => onPaint(key, color)} />
      <Tooltip label="Back to the default">
        <ActionIcon size="sm" disabled={!paints[key]} onClick={() => onPaint(key, null)} aria-label="Back to the default">
          <IconRotate size={14} />
        </ActionIcon>
      </Tooltip>
    </SettingRow>
  )
  return (
    <PanelSection value="colors" title="Colors">
      {row('all', 'All printed', printedColor)}
      {printed.map((part) => row(part, part, paints.all ?? printedColor))}
    </PanelSection>
  )
}
