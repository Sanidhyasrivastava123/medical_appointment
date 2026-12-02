import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Card, Button, Badge } from '@mediconnect/shared-ui'
import {
  bookAppointment,
  addNotification,
  selectCurrentUser,
  selectDoctors,
} from '@mediconnect/shared-store'
import './BookAppointment.css'

// Available time slots for booking
const TIME_SLOTS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
]

export default function BookAppointment() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const currentUser = useSelector(selectCurrentUser)
  const doctors = useSelector(selectDoctors)

  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [reason, setReason] = useState('')
  const [booked, setBooked] = useState(false)
  const [error, setError] = useState('')

  function handleBook() {
    if (!selectedDoctor) return setError('Please select a doctor.')
    if (!date)           return setError('Please select a date.')
    if (!time)           return setError('Please select a time slot.')
    if (!reason.trim())  return setError('Please describe your reason for visit.')
    setError('')

    // Write the new appointment to the shared store — the doctor dashboard
    // will reflect it immediately because they read from the same store instance.
    dispatch(bookAppointment({
      patientId:   currentUser.id,
      patientName: currentUser.name,
      doctorId:    selectedDoctor.id,
      doctorName:  selectedDoctor.name,
      specialty:   selectedDoctor.specialty,
      date,
      time,
      reason,
    }))

    // Also notify the patient that their appointment is pending
    dispatch(addNotification({
      userId:  currentUser.id,
      message: `Your appointment with ${selectedDoctor.name} on ${date} at ${time} is pending confirmation.`,
      type:    'info',
    }))

    // Notify the doctor that a new appointment request came in
    dispatch(addNotification({
      userId:  selectedDoctor.id,
      message: `New appointment request from ${currentUser.name} on ${date} at ${time}.`,
      type:    'info',
    }))

    setBooked(true)
  }

  if (booked) {
    return (
      <div className="book-success">
        <Card>
          <div className="book-success__inner">
            <span className="book-success__icon">🎉</span>
            <h2>Appointment Booked!</h2>
            <p>
              Your appointment with <strong>{selectedDoctor?.name}</strong> on{' '}
              <strong>{date}</strong> at <strong>{time}</strong> has been submitted.
              The doctor will confirm shortly.
            </p>
            <div className="book-success__actions">
              <Button onClick={() => navigate('/patient/appointments')}>
                View My Appointments
              </Button>
              <Button variant="secondary" onClick={() => {
                setSelectedDoctor(null)
                setDate('')
                setTime('')
                setReason('')
                setBooked(false)
              }}>
                Book Another
              </Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="book-appointment">
      <div className="book-appointment__header">
        <h1>Book an Appointment</h1>
        <p>Select a doctor and choose a convenient time slot.</p>
      </div>

      {/* Step 1 — Choose a doctor */}
      <Card title="Step 1 — Choose a Doctor">
        <div className="doctor-grid">
          {doctors.map(doc => (
            <button
              key={doc.id}
              className={`doctor-card ${selectedDoctor?.id === doc.id ? 'doctor-card--selected' : ''}`}
              onClick={() => setSelectedDoctor(doc)}
            >
              <div className="doctor-card__avatar">{doc.avatarInitials}</div>
              <div className="doctor-card__info">
                <p className="doctor-card__name">{doc.name}</p>
                <p className="doctor-card__specialty">{doc.specialty}</p>
              </div>
              {selectedDoctor?.id === doc.id && (
                <span className="doctor-card__check">✓</span>
              )}
            </button>
          ))}
        </div>
      </Card>

      {/* Step 2 — Date & time */}
      <Card title="Step 2 — Choose Date & Time">
        <div className="datetime-row">
          <div className="form-group">
            <label className="form-label">Date</label>
            <input
              type="date"
              className="form-input"
              value={date}
              min={new Date().toISOString().split('T')[0]}
              onChange={e => setDate(e.target.value)}
            />
          </div>
        </div>
        {date && (
          <div className="time-slots">
            <p className="time-slots__label">Available Time Slots</p>
            <div className="time-slots__grid">
              {TIME_SLOTS.map(slot => (
                <button
                  key={slot}
                  className={`time-slot ${time === slot ? 'time-slot--selected' : ''}`}
                  onClick={() => setTime(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* Step 3 — Reason */}
      <Card title="Step 3 — Reason for Visit">
        <textarea
          className="form-textarea"
          rows={4}
          placeholder="Briefly describe your symptoms or reason for visiting…"
          value={reason}
          onChange={e => setReason(e.target.value)}
        />
      </Card>

      {/* Summary & submit */}
      {selectedDoctor && date && time && (
        <Card title="Booking Summary">
          <div className="summary">
            <div className="summary__row">
              <span className="summary__label">Doctor</span>
              <span className="summary__value">{selectedDoctor.name}</span>
            </div>
            <div className="summary__row">
              <span className="summary__label">Specialty</span>
              <span className="summary__value">{selectedDoctor.specialty}</span>
            </div>
            <div className="summary__row">
              <span className="summary__label">Date</span>
              <span className="summary__value">{date}</span>
            </div>
            <div className="summary__row">
              <span className="summary__label">Time</span>
              <span className="summary__value">{time}</span>
            </div>
            <div className="summary__row">
              <span className="summary__label">Status</span>
              <Badge text="pending" variant="pending" />
            </div>
          </div>
        </Card>
      )}

      {error && <p className="form-error">{error}</p>}

      <div className="book-appointment__actions">
        <Button variant="secondary" onClick={() => navigate('/patient')}>
          Cancel
        </Button>
        <Button onClick={handleBook}>
          Confirm Booking
        </Button>
      </div>
    </div>
  )
}
