import { motion } from 'framer-motion'
import { Eraser } from 'lucide-react'

export default function CanvasToolbar({ itemCount, onClearCanvas }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="absolute left-6 right-6 top-6 z-30 flex items-center justify-between"
    >
      <div className="rounded-full border border-neutral-200/80 bg-white/70 px-4 py-2 text-xs font-medium text-neutral-500 shadow-sm backdrop-blur-md">
        {itemCount === 0
          ? 'Canvas empty'
          : `${itemCount} image${itemCount === 1 ? '' : 's'} on board`}
      </div>

      <button
        type="button"
        onClick={onClearCanvas}
        disabled={itemCount === 0}
        className="interactive-btn flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white/70 px-4 py-2 text-xs font-medium text-neutral-600 shadow-sm backdrop-blur-md transition-all hover:border-neutral-300 hover:bg-white hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Eraser className="size-3.5" strokeWidth={1.75} />
        Clear canvas
      </button>
    </motion.div>
  )
}
