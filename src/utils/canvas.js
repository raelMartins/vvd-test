export const CANVAS_SPRING = { type: 'spring', stiffness: 300, damping: 25 }

export const CANVAS_ITEM_WIDTH = 220

export function getDefaultCanvasPosition(index) {
  const column = index % 3
  const row = Math.floor(index / 3)

  return {
    x: 80 + column * 48,
    y: 80 + row * 48,
  }
}

export function isPointInsideRect(clientX, clientY, rect) {
  return (
    clientX >= rect.left &&
    clientX <= rect.right &&
    clientY >= rect.top &&
    clientY <= rect.bottom
  )
}
