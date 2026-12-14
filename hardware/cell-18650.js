// DrivaBot - drivabot.com
// 18650 Li-ion cell, flat top: the two the compact robot's UPS board takes (hardware/power/ups-2s.js), the three of
// hardware/power/ups-3s.js. Under 67 mm long, the holders' limit: some protected cells are longer. Units: mm.
// Frame: the cell lying along x, its - end at x = 0, its + end towards +x, its axis at y = 0, resting on z = 0.
// Sketch-first: the wrap and the + cap each a side view (a circle in y, z) extruded along x.

const { body, diameter, dimension } = require('../lib/occ')
const { circle, extrudeX } = require('../lib/shapes')

const CELL = { diameter: 18.6, length: 65.2 }
const CAP = { diameter: 7, height: 0.8 } // the + terminal, past the wrap

const R = CELL.diameter / 2
const L = CELL.length

const main = () => [
  body(extrudeX(circle([0, R], R), 0, L - CAP.height), 'cell'),
  body(extrudeX(circle([0, R], CAP.diameter / 2), L - CAP.height, L), 'stainless'),
]

// Datasheet: its length (the holders' limit) and its diameter.
const dimensions = () => [
  dimension('length', [0, -R, 0], [L, -R, 0], [0, -4, 0]),
  diameter('cell', [0, 0, R], CELL.diameter),
]

module.exports = { main, dimensions, CELL }
