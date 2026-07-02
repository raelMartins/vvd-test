export function filterLibrary(items, { search = '', activeTag = 'All' } = {}) {
  const query = search.trim().toLowerCase()

  return items.filter((item) => {
    if (item.onCanvas) return false

    const matchesTag =
      activeTag === 'All' ||
      item.tags.some((tag) => tag.toLowerCase() === activeTag.toLowerCase())

    const matchesSearch =
      query === '' ||
      item.title.toLowerCase().includes(query) ||
      item.tags.some((tag) => tag.toLowerCase().includes(query))

    return matchesTag && matchesSearch
  })
}
