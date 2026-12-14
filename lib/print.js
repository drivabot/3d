// DrivaBot - drivabot.com
// Printing allowances, shared by every printed part.

// Gap added to every side of a pocket that takes a bought part (nut, insert, PCB) so it fits after printing.
const PRINT_CLEARANCE = 0.2

// Gap added to every side of a hole a screw passes through: a printed hole of the nominal diameter + 0.3 lets it pass
// freely and still centers it (the ISO 273 clearance, M2 = 2.4, wobbles in printed plastic).
const HOLE_CLEARANCE = 0.15

// The outline of a pocket round a bought part (a drawing of its outline, read off the placed model): grown by the
// clearance, every point of it as far from the part, its corners round. Every pocket round a servo is drawn by it.
const pocketOutline = (drawing) => drawing.offset(PRINT_CLEARANCE, { lineJoinType: 'round' })

module.exports = { PRINT_CLEARANCE, HOLE_CLEARANCE, pocketOutline }
