// DrivaBot - drivabot.com
// The right side: how the shown model is shown (options, display, colors, joints), each section folding away.

import { Accordion, AppShell } from '@mantine/core'
import type { JointsState, ViewerHandle, ViewerState } from './viewer-tools'
import { SidePanel } from './SidePanel'
import { OptionsPanel } from './OptionsPanel'
import { DisplayPanel } from './DisplayPanel'
import { ColorsPanel } from './ColorsPanel'
import { JointsPanel } from './JointsPanel'

type Props = {
  state: ViewerState
  joints: JointsState
  viewer: () => ViewerHandle | null
  onToggle: (word: string) => void
  onPick: (choice: string, value: string) => void
  onPaint: (part: string, color: string | null) => void
  onClose: () => void
}

export function SettingsAside({ state, joints, viewer, onToggle, onPick, onPaint, onClose }: Props) {
  return (
    <AppShell.Aside>
      <SidePanel title="Settings" onClose={onClose}>
        <Accordion multiple defaultValue={['options', 'display', 'joints']} classNames={{ control: 'section-control', label: 'section-label' }}>
          <OptionsPanel state={state} onToggle={onToggle} onPick={onPick} />
          <DisplayPanel state={state} viewer={viewer} />
          <ColorsPanel state={state} onPaint={onPaint} />
          <JointsPanel joints={joints} viewer={viewer} />
        </Accordion>
      </SidePanel>
    </AppShell.Aside>
  )
}
