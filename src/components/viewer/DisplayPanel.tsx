// DrivaBot - drivabot.com
// The stage's display settings: one switch per setting with its key, a sub-setting indented under its parent.

import { Switch } from '@mantine/core'
import { SETTINGS, type ViewerHandle, type ViewerState } from './viewer-tools'
import { PanelSection } from './PanelSection'
import { SettingRow } from './SettingRow'

export function DisplayPanel({ state, viewer }: { state: ViewerState; viewer: () => ViewerHandle | null }) {
  return (
    <PanelSection value="display" title="Display">
      {SETTINGS.map((s) => (
        <SettingRow key={s.key} label={s.label} title={s.title} shortcut={s.key} sub={!!s.parent}>
          <Switch size="xs" checked={state[s.on]} disabled={s.parent ? !state[s.parent] : false} aria-label={s.label}
            onChange={() => { const v = viewer(); if (v) s.run(v) }} />
        </SettingRow>
      ))}
    </PanelSection>
  )
}
