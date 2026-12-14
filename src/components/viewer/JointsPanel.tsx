// DrivaBot - drivabot.com
// The shown model's joints (servos, wheels), only when it has some: a slider per joint with a range, one slider for
// every endless joint together (the wheels) and a switch that drives them, a reset to rest.

import { Box, Button, Group, Slider, Switch, Text } from '@mantine/core'
import type { JointsState, ViewerHandle } from './viewer-tools'
import { PanelSection } from './PanelSection'
import { SettingRow } from './SettingRow'

export function JointsPanel({ joints, viewer }: { joints: JointsState; viewer: () => ViewerHandle | null }) {
  const ranged = joints.list.filter((j) => j.range)
  const endless = joints.list.filter((j) => !j.range)
  if (joints.list.length === 0) return null
  const run = (fn: (v: ViewerHandle) => void) => { const v = viewer(); if (v) fn(v) }
  const slider = (key: string, label: string, [min, max]: [number, number], angle: number, set: (v: ViewerHandle, a: number) => void) => (
    <Box key={key} py={4}>
      <Group justify="space-between" mb={4}>
        <Text size="sm">{label}</Text>
        <Text size="xs" c="cyan" ff="monospace">{Math.round(angle)}°</Text>
      </Group>
      <Slider size="sm" min={min} max={max} step={1} value={angle} label={null} aria-label={label}
        onChange={(a) => run((v) => set(v, a))} />
    </Box>
  )
  return (
    <PanelSection value="joints" title="Joints">
      {ranged.map((j) => slider(j.name, j.name, j.range!, j.angle, (v, a) => v.setJoint(j.name, a)))}
      {endless.length > 0 && slider('endless', endless.length > 1 ? `${endless.length} wheels` : endless[0].name, [-180, 180],
        endless[0].angle, (v, a) => v.setEndless(a))}
      {endless.length > 0 && (
        <SettingRow label="Drive">
          <Switch size="xs" checked={joints.driving} onChange={() => run((v) => v.toggleDrive())} aria-label="Drive" />
        </SettingRow>
      )}
      <Button size="xs" variant="light" color="gray" mt={6} onClick={() => run((v) => v.resetJoints())}>Rest</Button>
    </PanelSection>
  )
}
