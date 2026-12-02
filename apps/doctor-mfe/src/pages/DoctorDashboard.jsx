import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { Card, Badge, Button } from '@mediconnect/shared-ui'
import {
  selectCurrentUser,
  selectAppointmentsForDoctor,
  selectUnreadCountForUser,
  acceptAppointment,
  rejectAppointment,
  addNotification,
} from '@mediconnect/shared-store'
import './DoctorDashboard.css'

export default function DoctorDashboard() {
  const dispatch = useDispatch()
  const user = useSelector(selectCurrentUser)
  const appointments = useSelector(state =>
    selectAppointmentsForDoctor(state, user?.id)
  )
  const unread = useSelector(state =>
    selectUnreadCountForUser(state, user?.id)
  )

  const pending   = appointments.filter(a => a.status === 'pending')
  const accepted  = appointments.filter(a => a.status === 'accepted')
  const completed = appointments.filter(a => a.status === 'completed')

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
      message: `Your appointment with ${user.name} on ${apt.date} at ${apt.time} was not available. Please rebook.`,
      type:    'warning',
    }))
  }

  return (
    <div className="doctor-dashboard">
      {/* Header */}
      <div className="doctor-dashboard__header">
        <div>
          <h1 className="doctor-dashboard__title">
            Good day, {user?.name} 👨‍⚕️
          </h1>
          <p className="doctor-dashboard__subtitle">
            {user?.specialty} · Here's your practice overview.
          </p>
        </div>
        <Link to="/doctor/appointments" className="btn-link">
          <Button variant="secondary">View All Appointments</Button>
        </Link>
      </div>

      {/* Stats row */}
      <div className="doctor-dashboard__stats">
        <Card className="stat-card">
          <div className="stat-card__inner">
            <span className="stat-card__icon">📋</span>
            <div>
              <p className="stat-card__label">Total</p>
              <p className="stat-card__value">{appointments.length}</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="stat-card__inner">
            <span className="stat-card__icon">⏳</span>
            <div>
              <p className="stat-card__label">Pending</p>
              <p className="stat-card__value">{pending.length}</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="stat-card__inner">
            <span className="stat-card__icon">✅</span>
            <div>
              <p className="stat-card__label">Accepted</p>
              <p className="stat-card__value">{accepted.length}</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="stat-card__inner">
            <span className="stat-card__icon">🔔</span>
            <div>
              <p className="stat-card__label">Notifications</p>
              <p className="stat-card__value">{unread}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Pending action queue — the most important section */}
      <Card
        title={`Pending Requests (${pending.length})`}
        actions={
          pending.length > 0
            ? <Badge text={`${pending.length} awaiting`} variant="warning" />
            : null
        }
      >
        {pending.length === 0 ? (
          <p className="empty-msg">🎉 No pending requests. All caught up!</p>
        ) : (
          <div className="pending-list">
            {pending.map(apt => (
              <div key={apt.id} className="pending-item">
                <div className="pending-item__info">
                  <div className="pending-item__patient-avatar">
                    {apt.patientName?.[0]}
                  </div>
                  <div>
                    <p className="pending-item__name">{apt.patientName}</p>
                    <p className="pending-item__meta">
                      📅 {apt.date} · 🕐 {apt.time}
                    </p>
                    <p className="pending-item__reason">"{apt.reason}"</p>
                  </div>
                </div>
                <div className="pending-item__actions">
                  <Button size="sm" onClick={() => handleAccept(apt)}>
                    Accept
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => handleReject(apt)}>
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Accepted upcoming appointments */}
      <Card title={`Upcoming Appointments (${accepted.length})`}>
        {accepted.length === 0 ? (
          <p className="empty-msg">No accepted appointments yet.</p>
        ) : (
          <table className="appt-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Date</th>
                <th>Time</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {accepted.slice().reverse().map(apt => (
                <tr key={apt.id}>
                  <td>{apt.patientName}</td>
                  <td>{apt.date}</td>
                  <td>{apt.time}</td>
                  <td className="reason-cell">{apt.reason}</td>
                  <td><Badge text={apt.status} variant={apt.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  )
}
