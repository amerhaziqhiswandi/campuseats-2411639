import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import { recordRecentlyViewed } from '../services/recent.js'

function VendorPage() {
  const { id } = useParams() // /vendor/kafe-ali gives id = 'kafe-ali'
  const { vendor, menu, loading, error } = useVendor(id)
  const { user } = useAuth()

  // Persist menu sort choice in localStorage
  const [sortBy, setSortBy] = useLocalStorage('campuseats-sort', 'default')

  // Week 6 Personal Feature (Digit 9): Save recently viewed items to Firestore
  useEffect(() => {
    if (!user?.uid || !vendor || menu.length === 0) return

    const topItems = menu.slice(0, 2).map((item) => ({
      ...item,
      vendorName: vendor.name,
    }))

    // Record in reverse order so the first item ends up newest (index 0)
    async function saveRecent() {
      for (const item of [...topItems].reverse()) {
        await recordRecentlyViewed(user.uid, item)
      }
    }

    saveRecent()
  }, [id, vendor, menu, user])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  // 1. Check if vendor exists FIRST
  if (!vendor) {
    return (
      <section className="container">
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">
          There is no vendor called "{id}". <Link to="/" end>Back to vendors</Link>
        </p>
      </section>
    )
  }

  // 2. Attach vendorName to each item  //w7: added vendorOwnerUid to be able to share the vendor's orders with the stall owner
  const itemsWithVendor = menu.map((item) => ({
  ...item,
  vendorName: vendor.name,
  vendorOwnerUid: vendor.ownerUid ?? null,
  }))

  // 3. Sort menu items based on saved preference
  const sortedMenu = [...itemsWithVendor]
  if (sortBy === 'price-asc') {
    sortedMenu.sort((a, b) => a.price - b.price)
  } else if (sortBy === 'price-desc') {
    sortedMenu.sort((a, b) => b.price - a.price)
  } else if (sortBy === 'name') {
    sortedMenu.sort((a, b) => a.name.localeCompare(b.name))
  }

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>

      {/* Sort Controls */}
      <div style={{ margin: '1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <label htmlFor="menu-sort" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
          Sort by:
        </label>
        <select
          id="menu-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{ padding: '0.4rem 0.6rem', borderRadius: '8px', border: '1px solid #c5cbd3' }}
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name">Name (A–Z)</option>
        </select>
      </div>

      <MenuList items={sortedMenu} isOpen={vendor.isOpen} />
    </section>
  )
}

export default VendorPage