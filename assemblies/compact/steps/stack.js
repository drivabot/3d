// DrivaBot - drivabot.com
// An assembly step of the compact robot (assemblies/compact/robot.js): the stack on the floor, the floor alone
// under it: the 20 mm standoffs, the UPS with its cells, the 6 mm standoffs, the Pi, the 20 mm standoffs to the lid. Its
// board, the robot's choice: the Zero 2 W on its adapter is shown by `zero`.
// Units: mm. Frame: assemblies/compact/robot.js.

const { BODY } = require('../../../lib/body')
const { CHOICES: { board }, compactRobot } = require('../robot')

const CHOICES = { board }
const main = ({ board = 'pi3' } = {}) => compactRobot(BODY, { tub: require('../../../parts/body/body-floor'), lid: require('../../../parts/body/body-lid'),
  board, show: ['floor', 'stack'] })()

module.exports = { main, CHOICES }
