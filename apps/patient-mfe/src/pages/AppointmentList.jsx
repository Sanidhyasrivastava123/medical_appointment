import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Card, Badge, Button } from '@mediconnect/shared-ui'
import {
  selectCurrentUser,
  selectAppointmentsForPatient,
} from '@mediconnect/shared-store'
import './AppointmentList.css'

const STATUS_FILTERS = ['all', 'pending', 'accepted', 'rejected', 'completed']

export default function AppointmentList() {
  const user = useSelector(selectCurrentUser)
  const appointments = useSelector(state =>
    selectAppointmentsForPatient(state, user?.id)
  )
  const [filter, setFilter] = useState('all')

  const filtered =
    filter === 'all'
      ? appointments
      : appointments.filter(a => a.status === filter)

  const sorted = filtered.slice().sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  )

  return (
    <div className="appointment-list">
      <div className="appointment-list__header">
        <div>
          <h1>My Appointments</h1>
          <p>{appointments.length} total appointment{appointments.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/patient/book" className="btn-link">
          <Button>+ Book New</Button>
        </Link>
      </div>

      {/* Status filter tabs */}
      <div className="filter-tabs">
        {STATUS_FILTERS.map(f => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'filter-tab--active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            <span className="filter-tab__count">
              {f === 'all'
                ? appointments.length
                : appointments.filter(a => a.status === f).length}
            </span>
          </button>
        ))}
      </div>

      {/* Appointment cards */}
      {sorted.length === 0 ? (
        <Card>
          <p className="empty-msg">
            {filter === 'all'
              ? 'You have no appointments yet.'
              : `No ${filter} appointments.`}
          </p>
        </Card>
      ) : (
        <div className="apt-cards">
          {sorted.map(apt => (
            <AppointmentCard key={apt.id} apt={apt} />
          ))}
        </div>
      )}
    </div>
  )
}

function AppointmentCard({ apt }) {
  // Use the 4th character of the doctor name as a simple avatar initial
  // (skipping "Dr. " prefix = index 4)
  const initial = apt.doctorName?.length > 4 ? apt.doctorName[4] : 'D'

  return (
    <Card className="apt-card">
      <div className="apt-card__inner">
        <div className="apt-card__left">
          <div className="apt-card__avatar">{initial}</div>
        </div>
        <div className="apt-card__content">
          <div className="apt-card__top">
            <span className="apt-card__doctor">{apt.doctorName}</span>
            <Badge text={apt.status} variant={apt.status} />
          </div>
          <span className="apt-card__specialty">{apt.specialty}</span>
          <div className="apt-card__meta">
            <span>📅 {apt.date}</span>
            <span>🕐 {apt.time}</span>
          </div>
          <p className="apt-card__reason">"{apt.reason}"</p>
        </div>
      </div>
    </Card>
  )
}
