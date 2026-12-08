import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

function NavBar() {
  const { customer, token, logout } = useAuth()

  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="SwiftParcel home">
        <span className="brand-mark" aria-hidden="true">S</span>
        <span>swift<span className="brand-accent">parcel</span></span>
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        {token && (
          <>
            <NavLink to="/book">Book a parcel</NavLink>
            <NavLink to="/my-parcels">My parcels</NavLink>
          </>
        )}
      </nav>

      <div className="nav-account">
        {token ? (
          <>
            <span className="account-name">{customer?.name || 'Customer'}</span>
            <button className="text-button" type="button" onClick={logout}>
              Sign out
            </button>
          </>
        ) : (
          <span className="secure-label"><span aria-hidden="true">●</span> Secure delivery</span>
        )}
      </div>
    </header>
  )
}

export default NavBar
