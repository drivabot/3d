// DrivaBot - drivabot.com
// An assembly step of the compact robot (assemblies/compact/robot.js): the lid alone, the pan servo dropped in and its cap
// screwed over its ears. Joint the viewer turns: pan.
// Units: mm. Frame: assemblies/compact/robot.js.

const { BODY } = require('../../../lib/body')
const { compactRobot } = require('../robot')

const main = compactRobot(BODY, { tub: require('../../../parts/body/body-floor'), lid: require('../../../parts/body/body-lid'), show: ['lid'] })

module.exports = { main }
