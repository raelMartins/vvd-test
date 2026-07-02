const STORAGE_KEY = 'inspiration-board-library'

export function isValidLibraryItem(item) {
  if (!item || typeof item !== 'object') return false
  if (typeof item.id !== 'string') return false
  if (typeof item.url !== 'string') return false
  if (typeof item.title !== 'string') return false
  if (!Array.isArray(item.tags)) return false
  if (typeof item.onCanvas !== 'boolean') return false

  if (item.onCanvas) {
    const position = item.canvasPosition
    if (
      !position ||
      typeof position.x !== 'number' ||
      typeof position.y !== 'number'
    ) {
      return false
    }
  }

  return true
}

export function loadLibrary(fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return fallback
    if (!parsed.every(isValidLibraryItem)) return fallback

    return parsed
  } catch {
    return fallback
  }
}

export function saveLibrary(library) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(library))
  } catch (error) {
    console.warn('Failed to persist inspiration board state:', error)
  }
}
