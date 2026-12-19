import { describe, it, expect } from 'vitest'
import { addRecentlyViewed } from '../features.js'

describe('addRecentlyViewed', () => {
  it('places the newest item first and deduplicates existing items', () => {
    const initial = [
      { id: '1', name: 'Nasi Lemak' },
      { id: '2', name: 'Mee Goreng' },
    ]
    const result = addRecentlyViewed(initial, { id: '2', name: 'Mee Goreng' })
    expect(result.map((i) => i.id)).toEqual(['2', '1'])
  })

  it('caps the list at 5 items', () => {
    const initial = [
      { id: '1' },
      { id: '2' },
      { id: '3' },
      { id: '4' },
      { id: '5' },
    ]
    const result = addRecentlyViewed(initial, { id: '6' })
    expect(result).toHaveLength(5)
    expect(result.map((i) => i.id)).toEqual(['6', '1', '2', '3', '4'])
  })
})
