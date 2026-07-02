import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import TruncatedText from '../TruncatedText'
import { CANVAS_ITEM_WIDTH, CANVAS_SPRING } from '../../utils/canvas'

export default function CanvasItem({
  item,
  constraintsRef,
  onRemove,
  onPositionChange,
  onDragMove,
}) {
  const [isDragging, setIsDragging] = useState(false)
  const { x, y } = item.canvasPosition

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.06}
      dragConstraints={constraintsRef}
      className={`absolute touch-none select-none ${
        isDragging ? 'z-50 cursor-grabbing' : 'z-10 cursor-grab'
      }`}
      style={{ width: CANVAS_ITEM_WIDTH }}
      initial={{ opacity: 0, scale: 0.75, x, y }}
      animate={{
        opacity: 1,
        scale: isDragging ? 1.05 : 1,
        x,
        y,
      }}
      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.22 } }}
      transition={CANVAS_SPRING}
      onDragStart={() => setIsDragging(true)}
      onDrag={(event) => onDragMove?.(event)}
      onDragEnd={(event, info) => {
        setIsDragging(false)
        onPositionChange(
          item.id,
          x + info.offset.x,
          y + info.offset.y,
          event,
        )
      }}
      whileDrag={{
        scale: 1.05,
        boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
      }}
    >
      <div
        className={`group relative overflow-hidden rounded-xl border border-neutral-200/90 bg-white transition-shadow duration-200 ${
          isDragging ? 'shadow-2xl' : 'shadow-md hover:shadow-lg'
        }`}
      >
        <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
          <img
            src={item.url}
            alt={item.title}
            draggable={false}
            className="pointer-events-none h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0 border-t border-neutral-100 px-3 py-2">
          <TruncatedText
            text={item.title}
            className="text-xs font-medium text-neutral-800"
          />
        </div>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onRemove(item.id)
          }}
          className="interactive-btn absolute right-2 top-2 rounded-full border border-neutral-200/80 bg-white/90 p-1 text-neutral-500 opacity-0 shadow-sm backdrop-blur-sm transition-all hover:text-neutral-900 group-hover:opacity-100"
          aria-label={`Remove ${item.title} from canvas`}
        >
          <X className="size-3.5" strokeWidth={2} />
        </button>
      </div>
    </motion.div>
  )
}
