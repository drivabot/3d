// DrivaBot - drivabot.com
// Which sides of the viewer show (the model list, the settings). A large screen: each beside the stage, shown or
// hidden by its button, remembered. A small one: one at a time over the stage, closed at first and by a model pick.

import { useEffect, useState } from 'react'
import { useLocalStorage, useMediaQuery } from '@mantine/hooks'
import { em } from '@mantine/core'

export type Side = 'list' | 'settings'
export type Sides = { shown: Record<Side, boolean>; mobile: Side | null; isShown: (side: Side) => boolean; toggle: (side: Side) => void; close: (side: Side) => void }

const SMALL = `(max-width: ${em(767.98)})` // under Mantine's sm, the AppShell's breakpoint

export function useSides(modelId: string | null): Sides {
  const small = useMediaQuery(SMALL)
  const [list, setList] = useLocalStorage({ key: 'viewer-list', defaultValue: true })
  const [settings, setSettings] = useLocalStorage({ key: 'viewer-settings', defaultValue: true })
  const [mobile, setMobile] = useState<Side | null>(null)
  useEffect(() => setMobile(null), [modelId])
  const set = { list: setList, settings: setSettings }
  return {
    shown: { list, settings },
    mobile,
    isShown: (side) => (small ? mobile === side : { list, settings }[side]),
    toggle: (side) => (small ? setMobile((m) => (m === side ? null : side)) : set[side]((v) => !v)),
    close: (side) => (small ? setMobile(null) : set[side](false)),
  }
}
