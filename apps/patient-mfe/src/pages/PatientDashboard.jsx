import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Card, Badge } from '@mediconnect/shared-ui'
import {
  selectCurrentUser,
  selectAppointmentsForPatient,
  selectUnreadCountForUser,
} from '@mediconnect/shared-store'
import './PatientDashboard.css'

export default function PatientDashboard() {
  const user = useSelector(selectCurrentUser)
  const appointments = useSelector(state =>
    selectAppointmentsForPatient(state, user?.id)
  )
  const unread = useSelector(state =>
    selectUnreadCountForUser(state, user?.id)
  )

  const pending   = appointments.filter(a => a.status === 'pending').length
  const accepted  = appointments.filter(a => a.status === 'accepted').length
  const completed = appointments.filter(a => a.status === 'completed').length

  return (
    <div className="patient-dashboard">
      {/* Welcome header */}
      <div className="patient-dashboard__header">
        <div>
          <h1 className="patient-dashboard__title">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="patient-dashboard__subtitle">
            Manage your appointments and health updates here.
          </p>
        </div>
        <Link to="/patient/book" className="btn-link">
          <button className="book-btn">+ Book Appointment</button>
        </Link>
      </div>

      {/* Stats row */}
      <div className="patient-dashboard__stats">
        <Card className="stat-card">
          <div className="stat-card__inner">
            <span className="stat-card__icon">📋</span>
            <div>
              <p className="stat-card__label">Total Appointments</p>
              <p className="stat-card__value">{appointments.length}</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="stat-card__inner">
            <span className="stat-card__icon">⏳</span>
            <div>
              <p className="stat-card__label">Pending</p>
              <p className="stat-card__value">{pending}</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="stat-card__inner">
            <span className="stat-card__icon">✅</span>
            <div>
              <p className="stat-card__label">Accepted</p>
              <p className="stat-card__value">{accepted}</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="stat-card__inner">
            <span className="stat-card__icon">🔔</span>
            <div>
              <p className="stat-card__label">Unread Notifications</p>
              <p className="stat-card__value">{unread}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent appointments quick view */}
      <Card title="Recent Appointments">
        {appointments.length === 0 ? (
          <p className="empty-msg">No appointments yet. Book one to get started!</p>
        ) : (
          <table className="appt-table">
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Specialty</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.slice().reverse().slice(0, 5).map(apt => (
                <tr key={apt.id}>
                  <td>{apt.doctorName}</td>
                  <td>{apt.specialty}</td>
                  <td>{apt.date}</td>
                  <td>{apt.time}</td>
                  <td><Badge text={apt.status} variant={apt.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {appointments.length > 0 && (
          <div className="view-all">
            <Link to="/patient/appointments" className="view-all__link">
              View all appointments →
            </Link>
          </div>
        )}
      </Card>
    </div>
  )
}
