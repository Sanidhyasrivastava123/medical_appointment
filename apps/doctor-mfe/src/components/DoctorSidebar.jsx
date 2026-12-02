import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  selectCurrentUser,
  selectUnreadCountForUser,
  selectAppointmentsForDoctor,
} from '@mediconnect/shared-store'
import './DoctorSidebar.css'

const NAV_ITEMS = [
  { to: '/doctor',               label: 'Dashboard',       icon: '🏠', exact: true },
  { to: '/doctor/appointments',  label: 'Appointments',    icon: '📋' },
  { to: '/doctor/notifications', label: 'Notifications',   icon: '🔔' },
]

export default function DoctorSidebar() {
  const user = useSelector(selectCurrentUser)
  const unread = useSelector(state => selectUnreadCountForUser(state, user?.id))
  const appointments = useSelector(state =>
    selectAppointmentsForDoctor(state, user?.id)
  )
  const pending = appointments.filter(a => a.status === 'pending').length

  return (
    <aside className="doctor-sidebar">
      <div className="doctor-sidebar__section-label">Doctor Portal</div>
      <nav className="doctor-sidebar__nav">
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.exact}
            className={({ isActive }) =>
              `doctor-sidebar__link ${isActive ? 'doctor-sidebar__link--active' : ''}`
            }
          >
            <span className="doctor-sidebar__icon">{item.icon}</span>
            <span className="doctor-sidebar__label">{item.label}</span>
            {item.label === 'Notifications' && unread > 0 && (
              <span className="doctor-sidebar__badge">{unread}</span>
            )}
            {item.label === 'Appointments' && pending > 0 && (
              <span className="doctor-sidebar__badge doctor-sidebar__badge--yellow">
                {pending}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Doctor profile card at the bottom of sidebar */}
      {user && (
        <div className="doctor-sidebar__profile">
          <div className="doctor-sidebar__avatar">{user.avatarInitials}</div>
          <div>
            <p className="doctor-sidebar__name">{user.name}</p>
            <p className="doctor-sidebar__specialty">{user.specialty}</p>
          </div>
        </div>
      )}
    </aside>
  )
}
