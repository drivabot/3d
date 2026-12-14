// DrivaBot - drivabot.com
// The viewer page: the model list on the left, the 3D stage, its settings on the right (components/viewer/useSides.ts:
// beside it, or over it on a small screen). No model asked: the first one. Framed by drivabot.com: each address it
// shows is posted to the page, which keeps it in its own address.

import { useEffect } from 'react'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import { AppShell, Text } from '@mantine/core'
import { useModels } from '#/features/viewer/useModels'
import { ModelList } from './ModelList'
import { Stage } from './Stage'
import { SidePanel } from './SidePanel'
import { useSides } from './useSides'
import type { ViewerSearch } from '#/features/viewer/search'

export function Viewer({ modelId, search }: { modelId: string | null; search: ViewerSearch }) {
  const { models, error } = useModels()
  const navigate = useNavigate()
  const first = models?.[0]?.id
  const sides = useSides(modelId)
  useEffect(() => {
    if (!modelId && first) navigate({ to: '/$', params: { _splat: first }, replace: true })
  }, [modelId, first, navigate])

  const href = useRouterState({ select: (s) => s.location.href })
  useEffect(() => {
    if (window.self === window.top) return
    const post = () => window.parent.postMessage({ type: 'drivabot-3d:location', href }, '*') // the address isn't secret
    // Also on the page's ask: it may start listening after this first post.
    const onMessage = (e: MessageEvent) => e.source === window.parent && e.data?.type === 'drivabot-3d:where' && post()
    post()
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [href])

  return (
    <AppShell
      padding={0}
      navbar={{ width: 240, breakpoint: 'sm', collapsed: { desktop: !sides.shown.list, mobile: sides.mobile !== 'list' } }}
      aside={{ width: 300, breakpoint: 'sm', collapsed: { desktop: !sides.shown.settings, mobile: sides.mobile !== 'settings' } }}
    >
      <AppShell.Navbar>
        <SidePanel title="Models" onClose={() => sides.close('list')}>
          {models && <ModelList models={models} current={modelId} search={search} />}
          {error && <Text c="red" size="sm" px="sm">{error}</Text>}
        </SidePanel>
      </AppShell.Navbar>
      <AppShell.Main h="100dvh">
        <Stage modelId={modelId} search={search} sides={sides} />
      </AppShell.Main>
    </AppShell>
  )
}
