import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Card, Button, Badge } from '@mediconnect/shared-ui'
import {
  selectCurrentUser,
  selectAllAppointments,
} from '@mediconnect/shared-store'
import './HomePage.css'

export default function HomePage() {
  const navigate = useNavigate()
  const user = useSelector(selectCurrentUser)
  const allAppointments = useSelector(selectAllAppointments)

  const pending  = allAppointments.filter(a => a.status === 'pending').length
  const accepted = allAppointments.filter(a => a.status === 'accepted').length

  return (
    <div className="home-page">
      {/* Hero */}
      <div className="home-hero">
        <div className="home-hero__content">
          <div className="home-hero__badge">
            <Badge text="Healthcare Platform" variant="info" />
          </div>
          <h1 className="home-hero__title">
            Welcome to <span className="home-hero__brand">MediConnect</span>
          </h1>
          <p className="home-hero__subtitle">
            A connected healthcare platform where patients book appointments and
            doctors manage their practice — all in real time.
          </p>
          <div className="home-hero__actions">
            <Button size="lg" onClick={() => navigate('/patient')}>
              Patient Portal →
            </Button>
            <Button size="lg" variant="secondary" onClick={() => navigate('/doctor')}>
              Doctor Portal →
            </Button>
          </div>
        </div>
        <div className="home-hero__illustration">🏥</div>
      </div>

      {/* Live stats — reads from the shared Redux store */}
      <div className="home-stats">
        <Card className="home-stat">
          <p className="home-stat__value">{allAppointments.length}</p>
          <p className="home-stat__label">Total Appointments</p>
        </Card>
        <Card className="home-stat">
          <p className="home-stat__value">{pending}</p>
          <p className="home-stat__label">Pending Review</p>
        </Card>
        <Card className="home-stat">
          <p className="home-stat__value">{accepted}</p>
          <p className="home-stat__label">Confirmed</p>
        </Card>
        <Card className="home-stat">
          <p className="home-stat__value">3</p>
          <p className="home-stat__label">Available Doctors</p>
        </Card>
      </div>

      {/* Portal cards */}
      <div className="home-portals">
        <Card className="portal-card portal-card--patient">
          <div className="portal-card__icon">👤</div>
          <h2 className="portal-card__title">Patient Portal</h2>
          <p className="portal-card__desc">
            Browse available doctors, book appointments, track their status,
            and receive real-time notifications.
          </p>
          <ul className="portal-card__features">
            <li>✅ Book appointments with any doctor</li>
            <li>✅ Track appointment status live</li>
            <li>✅ Receive instant notifications</li>
            <li>✅ View your full appointment history</li>
          </ul>
          <Button fullWidth onClick={() => navigate('/patient')}>
            Go to Patient Portal
          </Button>
        </Card>

        <Card className="portal-card portal-card--doctor">
          <div className="portal-card__icon">👨‍⚕️</div>
          <h2 className="portal-card__title">Doctor Portal</h2>
          <p className="portal-card__desc">
            Review incoming appointment requests, accept or reject them,
            manage your schedule, and see patient information.
          </p>
          <ul className="portal-card__features">
            <li>✅ Review incoming requests</li>
            <li>✅ Accept or reject appointments</li>
            <li>✅ Mark appointments as complete</li>
            <li>✅ Patient notifications sent automatically</li>
          </ul>
          <Button fullWidth variant="secondary" onClick={() => navigate('/doctor')}>
            Go to Doctor Portal
          </Button>
        </Card>
      </div>

      {/* Architecture note */}
      <Card className="arch-note">
        <div className="arch-note__inner">
          <span className="arch-note__icon">⚡</span>
          <div>
            <p className="arch-note__title">Microfrontend Architecture</p>
            <p className="arch-note__text">
              This shell loads the Patient and Doctor portals as independent remote
              modules via <strong>Vite Module Federation</strong>. They share a single{' '}
              <strong>Redux store</strong> instance — so when a patient books an
              appointment, it appears instantly in the doctor's queue without any
              page refresh.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
