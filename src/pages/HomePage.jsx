import { useMemo } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { useCart } from '../hooks/useCart.js'
import { useVendors } from '../hooks/useVendors.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import VendorCard from '../components/VendorCard.jsx'
import RecentlyViewed from '../components/RecentlyViewed.jsx'

function HomePage() {
  const { user } = useAuth()
  const { vendors, loading, error, reload } = useVendors()
  const { addToCart } = useCart()

  const [vendorSort, setVendorSort] = useLocalStorage('campuseats-vendor-sort', 'default')
  
  // Week 5 per-user storage key (null or placeholder when logged out)
  const recentKey = user?.uid ? `ce-recent-${user.uid}` : null
  // Only connect to persistent localStorage when user is authenticated
  const [savedRecent, setSavedRecent] = useLocalStorage(recentKey || 'ce-temp-recent', [])

  // Rule: For guests, use a fixed default and do not show/save
  const recentItems = user?.uid ? savedRecent : []

  // Handler that adds to cart AND moves the item to the front of recentItems
  const handleAddFromRecent = (item) => {
    addToCart(item)
    if (!user?.uid) return // Do not save for guests

    setSavedRecent((prev = []) => {
      const remaining = prev.filter((i) => i.id !== item.id)
      return [item, ...remaining].slice(0, 5) // Max 5 items
    })
  }

  const sortedVendors = useMemo(() => {
    const list = [...vendors]
    if (vendorSort === 'name') {
      return list.sort((a, b) => a.name.localeCompare(b.name))
    }
    if (vendorSort === 'open') {
      return list.sort((a, b) => (b.isOpen ? 1 : 0) - (a.isOpen ? 1 : 0))
    }
    return list
  }, [vendors, vendorSort])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  return (
    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="section-title">Choose a vendor</h2>
        <select
          value={vendorSort}
          onChange={(e) => setVendorSort(e.target.value)}
          style={{ padding: '0.4rem 0.6rem', borderRadius: '8px', border: '1px solid #c5cbd3' }}
        >
          <option value="default">Default</option>
          <option value="name">Name (A–Z)</option>
          <option value="open">Open first</option>
        </select>
      </div>

      <div className="vendor-grid">
        {sortedVendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>

      {/* Render recently viewed only when user has items */}
      <RecentlyViewed 
        items={recentItems} 
        onClear={() => setSavedRecent([])} 
        onAdd={handleAddFromRecent} 
      />
    </section>
  )
}

export default HomePage