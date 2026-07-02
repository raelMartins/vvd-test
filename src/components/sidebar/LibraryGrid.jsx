import { AnimatePresence, motion } from 'framer-motion'
import { ImageOff, Plus } from 'lucide-react'
import TruncatedText from '../TruncatedText'

export default function LibraryGrid({ items, totalCount, onPlaceOnCanvas }) {
  return (
    <section aria-label="Library" className="flex-1">
      <div className="mb-3 text-xs font-medium uppercase tracking-wider text-neutral-400">
        Library
        {totalCount > 0 && (
          <span className="ml-1.5 font-normal normal-case tracking-normal text-neutral-300">
            · {items.length === totalCount
              ? `${totalCount} images`
              : `${items.length} of ${totalCount}`}
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-neutral-200 py-10 text-center"
        >
          <ImageOff className="size-5 text-neutral-300" strokeWidth={1.5} />
          <p className="text-sm text-neutral-400">No images match your filters</p>
        </motion.div>
      ) : (
        <motion.div layout className="grid grid-cols-2 gap-3">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="group overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <button
                    type="button"
                    onClick={() => onPlaceOnCanvas(item.id)}
                    className="interactive-btn absolute inset-0 flex items-center justify-center bg-neutral-900/0 opacity-0 transition-all duration-200 group-hover:bg-neutral-900/25 group-hover:opacity-100"
                    aria-label={`Add ${item.title} to canvas`}
                  >
                    <span className="flex size-9 scale-90 items-center justify-center rounded-full bg-white text-neutral-800 shadow-lg transition-transform duration-200 group-hover:scale-100">
                      <Plus className="size-4" strokeWidth={2} />
                    </span>
                  </button>
                </div>
                <div className="min-w-0 px-2.5 py-2">
                  <TruncatedText
                    text={item.title}
                    className="text-xs font-medium text-neutral-800"
                  />
                  {item.tags.length > 0 && (
                    <TruncatedText
                      text={item.tags.join(' · ')}
                      className="mt-0.5 text-[10px] text-neutral-400"
                    />
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  )
}
