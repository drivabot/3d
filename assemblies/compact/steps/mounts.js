// DrivaBot - drivabot.com
// An assembly step of the compact robot (assemblies/compact/robot.js): the floor turned over, the four motor mounts
// with their motors screwed under it, before the wheels and the drivers.
// Units: mm. Frame: assemblies/compact/modules/floor.js.

const { BODY } = require('../../../lib/body')
const { compactFloor } = require('../modules/floor')

const main = () => compactFloor(BODY, { tub: require('../../../parts/body/body-floor'), drivers: 1 }).bodies({ withWheels: false, withDrivers: false })

// Shown upside down, as it is built (scripts/models.mjs).
const VIEW = { upsideDown: true }

module.exports = { main, VIEW }
