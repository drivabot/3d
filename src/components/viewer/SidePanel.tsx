// DrivaBot - drivabot.com
// The inside of a side of the viewer (the model list, the settings): its title, a close button where it covers the
// stage (a small screen), its content scrolling on its own.

import type { ReactNode } from 'react'
import { ActionIcon, AppShell, Group, ScrollArea, Text } from '@mantine/core'
import { IconX } from '@tabler/icons-react'

export function SidePanel({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <>
      <AppShell.Section px="md" pt="sm" pb={4}>
        <Group justify="space-between" mih={28}>
          <Text className="panel-title">{title}</Text>
          <ActionIcon size="sm" hiddenFrom="sm" onClick={onClose} aria-label={`Close ${title.toLowerCase()}`}><IconX size={14} /></ActionIcon>
        </Group>
      </AppShell.Section>
      <AppShell.Section grow component={ScrollArea} px="xs" pb="md">{children}</AppShell.Section>
    </>
  )
}
