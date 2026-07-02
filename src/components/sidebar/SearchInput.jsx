import { Search } from 'lucide-react'

export default function SearchInput({ value, onChange }) {
  return (
    <section aria-label="Search">
      <label
        htmlFor="search"
        className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-neutral-400"
      >
        Search
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
          strokeWidth={1.75}
        />
        <input
          id="search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Filter by title or tag…"
          className="input-field py-2.5 pl-10 pr-3.5"
        />
      </div>
    </section>
  )
}
