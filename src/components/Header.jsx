import { NavLink } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

function Header() {
  const { count } = useCart()
  const { user, logout, role } = useAuth()
  const navigate = useNavigate()
  async function handleLogout() {
  if (user?.uid) {
    localStorage.removeItem(`ce-recent-${user.uid}`)
  }
  await logout()
  navigate('/')
  }

  return (
    <header className="header">
  <NavLink to="/" className="logo-link">
    <h1 className="logo">CampusEats</h1>
  </NavLink>
  <nav className="nav">
    <NavLink to="/" end>Vendors</NavLink>
    {role === 'vendor' && <NavLink to="/dashboard">Dashboard</NavLink>}
    {role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
    {role === 'student' && <NavLink to="/become-vendor">Sell food</NavLink>}
    <NavLink to="/orders">My Orders</NavLink>
    <NavLink to="/cart" className="cart">
      Cart <span className="badge">{count}</span>
    </NavLink>
    {user ? (
      <>
        <span className="user-name">
          Hi, {user.displayName || user.email} {role && `(${role})`}
        </span>
        <button type="button" className="link" onClick={handleLogout}>Log out</button>
      </>
    ) : (
      <NavLink to="/login">Log in</NavLink>
    )}
  </nav>
</header>

  )
}

export default Header