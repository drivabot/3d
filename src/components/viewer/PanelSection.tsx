// DrivaBot - drivabot.com
// A folding section of the settings panel (components/viewer/SettingsAside.tsx's accordion): its name, its rows.

import type { ReactNode } from 'react'
import { Accordion, Stack } from '@mantine/core'

export function PanelSection({ value, title, children }: { value: string; title: string; children: ReactNode }) {
  return (
    <Accordion.Item value={value}>
      <Accordion.Control>{title}</Accordion.Control>
      <Accordion.Panel><Stack gap={2}>{children}</Stack></Accordion.Panel>
    </Accordion.Item>
  )
}
