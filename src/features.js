export function addRecentlyViewed(list, item, max = 5) {
  const deduped = list.filter((entry) => entry.id !== item.id)
  return [item, ...deduped].slice(0, max)
}