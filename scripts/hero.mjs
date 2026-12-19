// DrivaBot - drivabot.com
// The robot on drivabot.com's landing: site/robot-hero.png (the still, also in the social banners) and
// site/robot-hero.glb, a light model the landing turns live, its camera following the pointer. Both show the open
// robot on mecanum wheels with its gripper from a lower front-left angle: the same turns, baked into the still's
// shapes, written in the model's scene extras (`turns`) for the page to apply. Without its cables (bodies flagged
// `cable`, the stretches): the frame and its parts alone, and a light model (all the wires would weigh 3.6 times it).
// Also site/robot-<view>.png, the same robot as stills from other angles (VIEWS), for the social banners, and
// site/robot-<words>.glb, the same light model in each configuration drivabot.com draws a robot in (LIGHT: its wiring
// test shows the owner's). Called by the build.

import { evaluate, listModels, toGlb } from './models.mjs'

const MODEL = 'assemblies/compact/robot'
const SHOWN = ['meca', 'gripper'] // its `with` list (scripts/models.mjs): the other options left out
// The light models besides the hero's, by their `with` list: either propulsion, with or without the gripper.
export const LIGHT = [['meca'], ['wheels'], ['wheels', 'gripper']]
// Degrees about an axis through the origin, in order: the front towards the eye, then seen a little from below.
const TURNS = [[65, [0, 0, 1]], [-8, [1, 1, 0]]]
// The other stills, by name: front, front right three-quarter, left side, all seen a little from below as the hero.
export const VIEWS = {
  front: [[115, [0, 0, 1]], [-8, [1, 1, 0]]],
  right: [[155, [0, 0, 1]], [-8, [1, 1, 0]]],
  side: [[20, [0, 0, 1]], [-8, [1, 1, 0]]],
}
const SIZE = 1200 // px, square
// Chord height 0.1 mm, 0.4 rad: a tenth of the viewer's triangles, no visible facet at the landing's size.
const MESHING = { tolerance: 0.1, angularTolerance: 0.4 }

const turn = (turns) => (shape) => turns.reduce((s, [degrees, axis]) => s.rotate(degrees, [0, 0, 0], axis), shape)

// The robot in one configuration (its `with` list), its configuration and options alone, untagged: the page asks for none.
const lightOf = (full, words) => {
  const config = full.configs.findIndex(({ config }) => full.choices.every(({ name, values }) => config[name] === (values.find((v) => words.includes(v)) ?? values[0])))
  const shown = (b) => (b.options ?? []).every((n) => words.includes(n)) && (!b.when || b.when.includes(config))
  const kept = (list) => list.filter(shown).map(({ options, when, level, ...b }) => b)
  const lift = full.configs[config]?.lift ?? 0
  const frame = { ...full.frame, shift: full.frame.shift.map((v, i) => (i === 2 ? v + lift : v)) }
  return { ...full, bodies: kept(full.bodies.filter((b) => !b.cable)), cables: [], wires: [], options: [], choices: [], configs: [],
    explode: null, frame, joints: kept(full.joints).map((j) => ({ ...j, origin: j.origin.map((v, i) => (i === 2 ? v + lift : v)) })) }
}
const lightGlb = (evaluated) => toGlb(evaluated, { meshing: MESHING, circles: false, extras: { turns: TURNS } })

/** -> { <words joined by +>: glb } Buffers, the LIGHT models. */
export const buildLight = async () => {
  const full = await evaluate(listModels().find((m) => m.id === MODEL))
  return Object.fromEntries(LIGHT.map((words) => [words.join('+'), lightGlb(lightOf(full, words))]))
}

// -> { png, glb, views: { <name>: png } } Buffers. renderer: scripts/render.mjs openRenderer().
export const buildHero = async (renderer) => {
  const full = await evaluate(listModels().find((m) => m.id === MODEL))
  const evaluated = lightOf(full, SHOWN)
  const { frame } = evaluated
  const light = lightGlb(evaluated)
  const { bodies } = evaluated
  // The bodies come in the model's own frame: shifted to the view's, then turned.
  const still = (turns) => toGlb({ bodies: bodies.filter((b) => !b.ghost)
    .map(({ local, probes, ...b }) => ({ ...b, shape: turn(turns)(b.shape.clone().translate(...frame.shift)) })), dimensions: [] })
  const render = (turns) => renderer.render(still(turns), { width: SIZE, height: SIZE })
  const views = {}
  for (const [name, turns] of Object.entries(VIEWS)) views[name] = await render(turns)
  return { glb: light, png: await render(TURNS), views }
}
