import { useEffect, useMemo, useState } from 'react'
import { mockLibrary } from '../data/mockLibrary'
import { getDefaultCanvasPosition } from '../utils/canvas'
import { loadLibrary, saveLibrary } from '../utils/storage'

export function useLibrary() {
  const [library, setLibrary] = useState(() => loadLibrary(mockLibrary))

  useEffect(() => {
    saveLibrary(library)
  }, [library])

  const canvasItems = useMemo(
    () => library.filter((item) => item.onCanvas),
    [library],
  )

  function handleAddImage(image) {
    setLibrary((current) => [image, ...current])
  }

  function handlePlaceOnCanvas(id) {
    setLibrary((current) => {
      const onCanvasCount = current.filter((item) => item.onCanvas).length

      return current.map((item) => {
        if (item.id !== id || item.onCanvas) return item

        return {
          ...item,
          onCanvas: true,
          canvasPosition: getDefaultCanvasPosition(onCanvasCount),
        }
      })
    })
  }

  function handleRemoveFromCanvas(id) {
    setLibrary((current) =>
      current.map((item) =>
        item.id === id ? { ...item, onCanvas: false } : item,
      ),
    )
  }

  function handleUpdateCanvasPosition(id, x, y) {
    setLibrary((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              canvasPosition: { x: Math.max(0, x), y: Math.max(0, y) },
            }
          : item,
      ),
    )
  }

  function handleClearCanvas() {
    setLibrary((current) =>
      current.map((item) => ({ ...item, onCanvas: false })),
    )
  }

  return {
    library,
    canvasItems,
    handleAddImage,
    handlePlaceOnCanvas,
    handleRemoveFromCanvas,
    handleUpdateCanvasPosition,
    handleClearCanvas,
  }
}
