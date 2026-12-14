// DrivaBot - drivabot.com
// Loads a part or a piece of hardware by its name, whatever folder it is grouped in (parts/grab/grab-head.js:
// part('grab-head')): the assemblies name them, the folders only sort them. A name is unique across the repo.

const { readdirSync } = require('node:fs')
const { join } = require('node:path')

const ROOT = join(__dirname, '..')

// Each category's sources by name, read once.
const found = {}
const sources = (dir) => {
  if (!found[dir]) {
    found[dir] = new Map()
    for (const file of readdirSync(join(ROOT, dir), { recursive: true })) {
      const path = String(file).replaceAll('\\', '/')
      if (!path.endsWith('.js')) continue
      const name = path.split('/').pop().slice(0, -3)
      if (found[dir].has(name)) throw new Error(`lib/models: two ${dir} named ${name}`)
      found[dir].set(name, join(ROOT, dir, path))
    }
  }
  return found[dir]
}

const load = (dir) => (name) => {
  const file = sources(dir).get(name)
  if (!file) throw new Error(`lib/models: no ${dir} named ${name}`)
  return require(file)
}

const part = load('parts')
const hardware = load('hardware')

module.exports = { part, hardware }
