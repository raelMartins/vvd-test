import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'

export default function TrashZone({ isActive }) {
  return (
    <motion.div
      animate={{
        scale: isActive ? 1.05 : 1,
        borderColor: isActive ? 'rgb(163 163 163)' : 'rgb(229 229 229)',
        backgroundColor: isActive
          ? 'rgb(245 245 245 / 0.95)'
          : 'rgb(255 255 255 / 0.7)',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="flex items-center gap-2 rounded-full border px-4 py-2.5 shadow-sm backdrop-blur-md"
      aria-hidden="true"
    >
      <Trash2
        className={`size-4 transition-colors ${
          isActive ? 'text-neutral-700' : 'text-neutral-400'
        }`}
        strokeWidth={1.75}
      />
      <span
        className={`text-xs font-medium transition-colors ${
          isActive ? 'text-neutral-700' : 'text-neutral-400'
        }`}
      >
        Drop to remove
      </span>
    </motion.div>
  )
}
