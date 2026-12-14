// DrivaBot - drivabot.com
// One line of a settings panel: its label (a tooltip saying more), its key on a keyboard, its control on the right;
// a sub-setting indented under its parent.

import type { ReactNode } from 'react'
import { Group, Kbd, Text, Tooltip } from '@mantine/core'

type Props = { label: string; title?: string; shortcut?: string; sub?: boolean; children: ReactNode }

export function SettingRow({ label, title, shortcut, sub, children }: Props) {
  const text = <Text size="sm" c={sub ? 'dimmed' : undefined} style={{ flex: 1 }} truncate>{label}</Text>
  return (
    <Group gap="xs" wrap="nowrap" pl={sub ? 'md' : 0} mih={30}>
      {title ? <Tooltip label={title} multiline maw={260} position="left">{text}</Tooltip> : text}
      {shortcut && <Kbd size="xs" visibleFrom="sm">{shortcut.toUpperCase()}</Kbd>}
      {children}
    </Group>
  )
}
