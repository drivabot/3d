// DrivaBot - drivabot.com
// Panel of the compact robot's closed body with the Zero 2 W (assemblies/compact/robot.js, its panels option, board zero),
// parts/panel/body-panel-front.js's design on the back, both its corners' arcs: closed (the Zero has no port there); air slots low. Units: mm.
// Frame: lib/body.js, the panel's bottom face (on the floor's top face) at z = 0.
// Printed lying on its outer face.

const { BODY } = require('../../lib/body')
const { panelPart } = require('./body-panel-front')

const { main, dimensions, placed } = panelPart(BODY, 'back', 'zero')

module.exports = { main, dimensions, placed }
