import { useSelector } from 'react-redux'
import { Link, useLocation } from 'react-router-dom'
import {
  selectCurrentUser,
  selectUnreadCountForUser,
} from '@mediconnect/shared-store'
import './Navbar.css'

/**
 * Navbar — shared top navigation used by the shell.
 * Reads current user and unread notification count from the shared Redux store.
 */
export default function Navbar() {
  const location = useLocation()
  const currentUser = useSelector(selectCurrentUser)
  const unreadCount = useSelector(state =>
    selectUnreadCountForUser(state, currentUser?.id)
  )

  const isActive = path => location.pathname.startsWith(path)

  return (
    <nav className="mc-navbar">
      {/* Brand */}
      <Link to="/" className="mc-navbar__brand">
        <span className="mc-navbar__brand-icon">🏥</span>
        <span className="mc-navbar__brand-name">MediConnect</span>
      </Link>

      {/* Main navigation links */}
      <div className="mc-navbar__links">
        <Link
          to="/"
          className={`mc-navbar__link ${location.pathname === '/' ? 'mc-navbar__link--active' : ''}`}
        >
          Home
        </Link>
        <Link
          to="/patient"
          className={`mc-navbar__link ${isActive('/patient') ? 'mc-navbar__link--active' : ''}`}
        >
          Patient Portal
        </Link>
        <Link
          to="/doctor"
          className={`mc-navbar__link ${isActive('/doctor') ? 'mc-navbar__link--active' : ''}`}
        >
          Doctor Portal
        </Link>
      </div>

      {/* User info + notification badge */}
      <div className="mc-navbar__user">
        {unreadCount > 0 && (
          <span className="mc-navbar__notif-badge" title="Unread notifications">
            {unreadCount}
          </span>
        )}
        <div className="mc-navbar__avatar">{currentUser?.avatarInitials}</div>
        <div className="mc-navbar__user-info">
          <span className="mc-navbar__user-name">{currentUser?.name}</span>
          <span className="mc-navbar__user-role">{currentUser?.role}</span>
        </div>
      </div>
    </nav>
  )
}
