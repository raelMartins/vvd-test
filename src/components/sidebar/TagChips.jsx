import { Tag } from 'lucide-react'
import { motion } from 'framer-motion'
import { TAG_CHIPS } from '../../constants/tags'

export default function TagChips({ activeTag, onTagChange }) {
  return (
    <section aria-label="Tag filters">
      <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-neutral-400">
        <Tag className="size-3.5" strokeWidth={1.75} />
        Tags
      </div>
      <div className="flex flex-wrap gap-2">
        {TAG_CHIPS.map((tag) => {
          const isActive = activeTag === tag

          return (
            <button
              key={tag}
              type="button"
              onClick={() => onTagChange(tag)}
              className={`interactive-btn relative rounded-full px-3 py-1 text-xs font-medium transition-colors duration-200 ${
                isActive
                  ? 'text-neutral-900'
                  : 'text-neutral-500 hover:text-neutral-700'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="active-tag-chip"
                  className="absolute inset-0 rounded-full border border-neutral-300 bg-white shadow-sm"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tag}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
