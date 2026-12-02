import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Card, Badge, Button } from '@mediconnect/shared-ui'
import {
  selectCurrentUser,
  selectAppointmentsForDoctor,
  acceptAppointment,
  rejectAppointment,
  completeAppointment,
  cancelAppointment,
  addNotification,
} from '@mediconnect/shared-store'
import './DoctorAppointments.css'

const STATUS_FILTERS = ['all', 'pending', 'accepted', 'rejected', 'completed']

export default function DoctorAppointments() {
  const dispatch = useDispatch()
  const user = useSelector(selectCurrentUser)
  const appointments = useSelector(state =>
    selectAppointmentsForDoctor(state, user?.id)
  )
  const [filter, setFilter] = useState('all')

  const filtered =
    filter === 'all'
      ? appointments
      : appointments.filter(a => a.status === filter)

  const sorted = filtered.slice().sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  )

  function handleAccept(apt) {
    dispatch(acceptAppointment(apt.id))
    dispatch(addNotification({
      userId:  apt.patientId,
      message: `Your appointment with ${user.name} on ${apt.date} at ${apt.time} has been accepted! ✅`,
      type:    'success',
    }))
  }

  function handleReject(apt) {
    dispatch(rejectAppointment(apt.id))
    dispatch(addNotification({
      userId:  apt.patientId,
      message: `Your appointment with ${user.name} on ${apt.date} at ${apt.time} could not be confirmed. Please rebook.`,
      type:    'warning',
    }))
  }

  function handleComplete(apt) {
    dispatch(completeAppointment(apt.id))
    dispatch(addNotification({
      userId:  apt.patientId,
      message: `Your appointment with ${user.name} has been marked as completed.`,
      type:    'info',
    }))
  }

  function handleCancel(apt) {
    dispatch(cancelAppointment(apt.id))
    dispatch(addNotification({
      userId:  apt.patientId,
      message: `Your appointment with ${user.name} on ${apt.date} has been cancelled. Please contact the clinic.`,
      type:    'warning',
    }))
  }

  return (
    <div className="doctor-appointments">
      <div className="doctor-appointments__header">
        <div>
          <h1>Appointment Management</h1>
          <p>{appointments.length} total appointment{appointments.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* Filter tabs */}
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

      {/* Appointment rows */}
      {sorted.length === 0 ? (
        <Card>
          <p className="empty-msg">
            {filter === 'all'
              ? 'No appointments in your queue.'
              : `No ${filter} appointments.`}
          </p>
        </Card>
      ) : (
        <div className="apt-rows">
          {sorted.map(apt => (
            <AptRow
              key={apt.id}
              apt={apt}
              onAccept={() => handleAccept(apt)}
              onReject={() => handleReject(apt)}
              onComplete={() => handleComplete(apt)}
              onCancel={() => handleCancel(apt)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function AptRow({ apt, onAccept, onReject, onComplete, onCancel }) {
  return (
    <Card className="apt-row">
      <div className="apt-row__inner">
        {/* Patient info */}
        <div className="apt-row__patient">
          <div className="apt-row__avatar">{apt.patientName?.[0]}</div>
          <div>
            <p className="apt-row__patient-name">{apt.patientName}</p>
            <p className="apt-row__reason">"{apt.reason}"</p>
          </div>
        </div>

        {/* Date/time */}
        <div className="apt-row__datetime">
          <span className="apt-row__date">📅 {apt.date}</span>
          <span className="apt-row__time">🕐 {apt.time}</span>
        </div>

        {/* Status */}
        <div className="apt-row__status">
          <Badge text={apt.status} variant={apt.status} />
        </div>

        {/* Context-aware action buttons */}
        <div className="apt-row__actions">
          {apt.status === 'pending' && (
            <>
              <Button size="sm" onClick={onAccept}>Accept</Button>
              <Button size="sm" variant="danger" onClick={onReject}>Reject</Button>
            </>
          )}
          {apt.status === 'accepted' && (
            <>
              <Button size="sm" variant="secondary" onClick={onComplete}>
                Mark Complete
              </Button>
              <Button size="sm" variant="ghost" onClick={onCancel}>Cancel</Button>
            </>
          )}
          {(apt.status === 'completed' || apt.status === 'rejected' || apt.status === 'cancelled') && (
            <span className="apt-row__done">—</span>
          )}
        </div>
      </div>
    </Card>
  )
}
