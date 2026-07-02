import { useMemo, useState } from 'react'
import SearchInput from './sidebar/SearchInput'
import TagChips from './sidebar/TagChips'
import UploadZone from './sidebar/UploadZone'
import LibraryGrid from './sidebar/LibraryGrid'
import { filterLibrary } from '../utils/filterLibrary'

export default function Sidebar({ library, onAddImage, onPlaceOnCanvas }) {
  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState('All')

  const libraryItems = useMemo(
    () => library.filter((item) => !item.onCanvas),
    [library],
  )

  const filteredItems = useMemo(
    () => filterLibrary(library, { search, activeTag }),
    [library, search, activeTag],
  )

  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex w-[350px] flex-col border-r border-neutral-200 bg-white/80 backdrop-blur-xl">
      <header className="border-b border-neutral-200 px-6 py-5">
        <h1 className="text-lg font-semibold tracking-tight text-neutral-900">
          Inspiration Board
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Curate, tag, and arrange your visual references.
        </p>
      </header>

      <div className="scrollbar-premium flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-6">
        <SearchInput value={search} onChange={setSearch} />
        <TagChips activeTag={activeTag} onTagChange={setActiveTag} />
        <UploadZone onAddImage={onAddImage} />
        <LibraryGrid
          items={filteredItems}
          totalCount={libraryItems.length}
          onPlaceOnCanvas={onPlaceOnCanvas}
        />
      </div>
    </aside>
  )
}
