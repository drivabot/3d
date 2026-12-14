// DrivaBot - drivabot.com
// The models by category, then by their folder (assemblies/compact/steps/…), each a link to its page shown as the
// current one is (features/viewer/search.ts sharedSearch(): a model ignores the words it has no use for).

import { Link } from '@tanstack/react-router'
import { NavLink, Text } from '@mantine/core'
import type { ModelEntry } from '#/features/viewer/client/model-source'
import { sharedSearch, type ViewerSearch } from '#/features/viewer/search'

type Folder = { name: string; models: ModelEntry[]; folders: Folder[] }

// The entry names carry their folder under the category (`compact/steps/motor`).
function tree(models: ModelEntry[]): Folder {
  const root: Folder = { name: '', models: [], folders: [] }
  for (const m of models) {
    let folder = root
    for (const name of m.name.split('/').slice(0, -1)) {
      folder = folder.folders.find((f) => f.name === name) ?? folder.folders[folder.folders.push({ name, models: [], folders: [] }) - 1]
    }
    folder.models.push(m)
  }
  return root
}

function FolderItems({ folder, current, search }: { folder: Folder; current: string | null; search: ViewerSearch }) {
  return (
    <>
      {folder.models.map((m) => (
        <NavLink key={m.id} label={m.name.split('/').at(-1)} active={m.id === current} className="model-link"
          renderRoot={(props) => <Link {...props} to="/$" params={{ _splat: m.id }} search={sharedSearch(search)} />} />
      ))}
      {folder.folders.map((f) => (
        <NavLink key={f.name} label={f.name} defaultOpened childrenOffset="sm" className="model-folder">
          <FolderItems folder={f} current={current} search={search} />
        </NavLink>
      ))}
    </>
  )
}

export function ModelList({ models, current, search }: { models: ModelEntry[]; current: string | null; search: ViewerSearch }) {
  const categories = [...new Set(models.map((m) => m.category))]
  return (
    <nav>
      {categories.map((category) => (
        <section key={category}>
          <Text className="panel-title" px="sm" mt="md" mb={4}>{category}</Text>
          <FolderItems folder={tree(models.filter((m) => m.category === category))} current={current} search={search} />
        </section>
      ))}
    </nav>
  )
}
