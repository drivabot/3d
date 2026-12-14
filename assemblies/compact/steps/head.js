// DrivaBot - drivabot.com
// An assembly step of the compact robot (assemblies/compact/robot.js): the lid and the head on it, the pan servo
// in the lid under its cap, the neck on its horn, the camera mount with the camera, its IR LEDs and the tilt servo.
// Joints the viewer turns: pan, tilt.
// Units: mm. Frame: assemblies/compact/robot.js.

const { BODY } = require('../../../lib/body')
const { compactRobot } = require('../robot')

const main = compactRobot(BODY, { tub: require('../../../parts/body/body-floor'), lid: require('../../../parts/body/body-lid'), show: ['top'] })

module.exports = { main }
