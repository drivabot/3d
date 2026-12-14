// DrivaBot - drivabot.com
// Adapter for the Raspberry Pi Zero 2 W: the Zero takes a larger board's place in the stack, at its height, its GPIO
// header where the larger boards have theirs, so that the UPS's pogo pins press under it (hardware/power/ups-2s.js),
// the wiring and the panels' maintenance jumper window line up the same. Its holes along the back are the A+ / B+'s
// back pair: it stands on the back columns as a larger board does. The adapter fills the front the Zero leaves: a plate
// as thick as a Pi's PCB on the front columns (the lid's columns go on from it at the same height), two ledges under the
// Zero's front holes, the Zero screwed on them with nuts underneath, in the room the UPS leaves under the board. Units: mm.
// Frame: lib/body.js, its plate's bottom face (a board's underside, the Zero's) at z = 0.
// Sketch-first: plate and ledges are top views, each extruded once.

const { body, copy, diameter, dimension, place } = require('../../lib/occ')
const { BODY } = require('../../lib/body')
const { SIZES, clearanceHoles, clearanceRadius, fastenerAt, nut, screw, screwLength } = require('../../lib/fasteners')
const { minus, extrudeZ, rect, roundedRect, union } = require('../../lib/shapes')
const { PCB_THICKNESS } = require('../../lib/raspberry-pi')
const { PRINT_CLEARANCE: C } = require('../../lib/print')
const { RPI_3A_PLUS } = require('../../hardware/pi/rpi-3a-plus')
const zero = require('../../hardware/pi/rpi-zero-2w')

const { RPI_ZERO_2W } = zero
const T = PCB_THICKNESS
const CORNER_RADIUS = 3
const LEDGE = { thickness: 2, around: 3.5 } // under the Zero's front holes: thickness, from the hole's center out
const NUT_ROOM = 0.5 // past a nut, for the screw's end

const SIZE = RPI_3A_PLUS.size
const [OX, OY] = BODY.zeroOffset
const ZERO_HOLES = RPI_ZERO_2W.holes.at.map(([x, y]) => [x + OX, y + OY])
const COLUMNS = BODY.columns.at
// The Zero's holes on the columns (its back pair, the larger boards' back holes) and on the ledges (its front pair).
const onColumn = ([x, y]) => COLUMNS.some(([cx, cy]) => Math.hypot(cx - x, cy - y) < 1e-6)
const LEDGE_HOLES = ZERO_HOLES.filter((p) => !onColumn(p))
const FRONT_COLUMNS = COLUMNS.filter(([, y]) => y < OY)
if (ZERO_HOLES.filter(onColumn).length !== 2) throw new Error('body-zero-adapter: the Zero\'s back holes are off the columns')

// The plate: the larger boards' outline in front of the Zero, clear of it.
const plate = () => minus(roundedRect([0, 0], [SIZE[0], OY - C], CORNER_RADIUS), clearanceHoles(BODY.columns.size, FRONT_COLUMNS))

// The ledges under the Zero's front holes, from under the plate to past the holes.
const ledges = () => minus(union(LEDGE_HOLES.map(([x, y]) => roundedRect(
  [Math.max(0, x - LEDGE.around), OY - C - LEDGE.around], [Math.min(SIZE[0], x + LEDGE.around), y + LEDGE.around], 1))),
clearanceHoles(RPI_ZERO_2W.holes.size, LEDGE_HOLES))

const main = () => [body(extrudeZ(plate(), 0, T).fuse(extrudeZ(ledges(), -LEDGE.thickness, 0.01)))]

// The hardware it holds, in place (the viewer's ghosts, the assemblies): the Zero, its front screws and their nuts.
const held = () => {
  const { size } = RPI_ZERO_2W.holes
  const { nut: { m } } = SIZES[size]
  const zeroScrew = screw({ size, length: screwLength(RPI_ZERO_2W.thickness + LEDGE.thickness + m + NUT_ROOM) })
  const zeroNut = nut({ size })
  return [
    place(zero.main(), (s) => s.translate(OX, OY, 0)),
    LEDGE_HOLES.map((p) => fastenerAt(copy(zeroScrew), [...p, RPI_ZERO_2W.thickness], '+z')),
    LEDGE_HOLES.map((p) => fastenerAt(copy(zeroNut), [...p, -LEDGE.thickness], '-z')),
  ]
}

// Datasheet: the front columns' holes, the Zero's front holes, from them to the back columns, thickness, ledges.
const dimensions = () => {
  const [[x0, y0], [x1]] = FRONT_COLUMNS
  const [[zx0, zy0], [zx1]] = LEDGE_HOLES
  return [
    dimension('columns', [x0, y0, T], [x1, y0, T], [0, -5, 0]),
    dimension('Zero holes', [zx0, zy0, 0], [zx1, zy0, 0], [0, 0, -3]),
    dimension('to the back columns', [zx1, zy0, 0], [zx1, COLUMNS.find(([x, y]) => x === zx1 && y > zy0)[1], 0], [5, 0, 0]),
    dimension('thickness', [0, 0, 0], [0, 0, T], [-4, -4, 0]),
    dimension('ledge', [zx0, zy0 + LEDGE.around, 0], [zx0, zy0 + LEDGE.around, -LEDGE.thickness], [0, 4, 0]),
    diameter('hole', [x0, y0, T], 2 * clearanceRadius(BODY.columns.size)),
  ]
}

const BODY_ZERO_ADAPTER = { thickness: T }

module.exports = { main, held, dimensions, BODY_ZERO_ADAPTER }
