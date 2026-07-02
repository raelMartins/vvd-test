import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LayoutGrid } from 'lucide-react'
import CanvasItem from './canvas/CanvasItem'
import CanvasToolbar from './canvas/CanvasToolbar'
import TrashZone from './canvas/TrashZone'
import { isPointInsideRect } from '../utils/canvas'

export default function Canvas({
  items,
  onRemoveFromCanvas,
  onUpdateCanvasPosition,
  onClearCanvas,
}) {
  const containerRef = useRef(null)
  const trashRef = useRef(null)
  const [isTrashActive, setIsTrashActive] = useState(false)
  const [isClearing, setIsClearing] = useState(false)

  function handlePositionChange(id, x, y, event) {
    const trashRect = trashRef.current?.getBoundingClientRect()

    if (
      trashRect &&
      isPointInsideRect(event.clientX, event.clientY, trashRect)
    ) {
      onRemoveFromCanvas(id)
      setIsTrashActive(false)
      return
    }

    onUpdateCanvasPosition(id, x, y)
    setIsTrashActive(false)
  }

  function handleDragMove(event) {
    const trashRect = trashRef.current?.getBoundingClientRect()
    if (!trashRect) return

    setIsTrashActive(
      isPointInsideRect(event.clientX, event.clientY, trashRect),
    )
  }

  function handleClearCanvas() {
    if (items.length === 0 || isClearing) return

    setIsClearing(true)
    onClearCanvas()

    window.setTimeout(() => setIsClearing(false), 400)
  }

  return (
    <main
      ref={containerRef}
      className="relative min-h-screen flex-1 overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle, rgb(212 212 212 / 0.6) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-neutral-100/30" />

      <CanvasToolbar itemCount={items.length} onClearCanvas={handleClearCanvas} />

      <div className="relative h-full min-h-screen">
        <AnimatePresence>
          {items.length === 0 && (
            <motion.div
              key="empty-state"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center p-8"
            >
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-neutral-200/80 bg-white/60 px-10 py-8 text-center shadow-sm backdrop-blur-sm">
                <LayoutGrid
                  className="size-6 text-neutral-300"
                  strokeWidth={1.5}
                />
                <p className="text-sm font-medium text-neutral-500">
                  Your canvas
                </p>
                <p className="max-w-xs text-xs leading-relaxed text-neutral-400">
                  Click the + on any library image to place it here, then drag
                  freely to arrange your board.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <CanvasItem
              key={item.id}
              item={item}
              constraintsRef={containerRef}
              onRemove={onRemoveFromCanvas}
              onPositionChange={handlePositionChange}
              onDragMove={handleDragMove}
            />
          ))}
        </AnimatePresence>

        {items.length > 0 && (
          <div ref={trashRef} className="absolute bottom-6 right-6 z-40">
            <TrashZone isActive={isTrashActive} />
          </div>
        )}
      </div>
    </main>
  )
}
