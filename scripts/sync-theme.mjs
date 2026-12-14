// DrivaBot - drivabot.com
// `pnpm sync:theme`: drivabot.com's Mantine theme (../web/src/theme.ts) copied as src/theme.ts, so the viewer framed
// by its /3d page looks the same. The copy is committed: a clone without ../web builds.

import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { root } from './models.mjs'

const source = join(root, '../web/src/theme.ts')
const text = readFileSync(source, 'utf8')
writeFileSync(join(root, 'src/theme.ts'),
  `// DrivaBot - drivabot.com\n// Copy of drivabot.com's theme (web: src/theme.ts) by \`pnpm sync:theme\`: never edited here.\n\n${text}`)
console.log(`src/theme.ts <- ${source}`)
