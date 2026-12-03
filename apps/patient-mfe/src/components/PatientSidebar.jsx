import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  selectCurrentUser,
  selectUnreadCountForUser,
  selectAppointmentsForPatient,
} from '@mediconnect/shared-store'
import './PatientSidebar.css'

const NAV_ITEMS = [
  { to: '/patient',               label: 'Dashboard',       icon: '🏠', exact: true },
  { to: '/patient/book',          label: 'Book Appointment', icon: '📅' },
  { to: '/patient/appointments',  label: 'My Appointments',  icon: '📋' },
  { to: '/patient/health-tips',   label: 'Health Tips',      icon: '💡' },
  { to: '/patient/notifications', label: 'Notifications',    icon: '🔔' },
]

export default function PatientSidebar() {
  const user = useSelector(selectCurrentUser)
  const unread = useSelector(state => selectUnreadCountForUser(state, user?.id))
  const appointments = useSelector(state =>
    selectAppointmentsForPatient(state, user?.id)
  )
  const pending = appointments.filter(a => a.status === 'pending').length

  return (
    <aside className="patient-sidebar">
      <div className="patient-sidebar__section-label">Patient Portal</div>
      <nav className="patient-sidebar__nav">
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.exact}
            className={({ isActive }) =>
              `patient-sidebar__link ${isActive ? 'patient-sidebar__link--active' : ''}`
            }
          >
            <span className="patient-sidebar__icon">{item.icon}</span>
            <span className="patient-sidebar__label">{item.label}</span>
            {item.label === 'Notifications' && unread > 0 && (
              <span className="patient-sidebar__badge">{unread}</span>
            )}
            {item.label === 'My Appointments' && pending > 0 && (
              <span className="patient-sidebar__badge patient-sidebar__badge--yellow">
                {pending}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
