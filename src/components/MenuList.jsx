import MenuItemCard from './MenuItemCard.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useCart } from '../hooks/useCart.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

function MenuList({ items = [], isOpen = true }) {
  const { user } = useAuth()
  const { addToCart } = useCart()

  const recentKey = user?.uid ? `ce-recent-${user.uid}` : 'ce-temp-recent'
  const [, setRecentItems] = useLocalStorage(recentKey, [])

  const handleAddItem = (item) => {
    if (!isOpen) return
    addToCart(item)
    if (!user?.uid) return
    
    setRecentItems((prev = []) => {
      const list = Array.isArray(prev) ? prev : []
      const remaining = list.filter((i) => i.id !== item.id)
      return [item, ...remaining].slice(0, 5)
    })
  }

  if (items.length === 0) return <p className="muted">No items on this menu yet.</p>

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
          onAdd={handleAddItem}
          disabled={!isOpen}
        />
      ))}
    </div>
  )
}

export default MenuList