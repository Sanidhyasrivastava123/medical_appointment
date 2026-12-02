import { createSlice } from '@reduxjs/toolkit'

// This slice is the backbone of cross-MFE communication.
// When a patient books an appointment, it appears instantly in the doctor dashboard
// because both MFEs read from this same shared Redux store instance.

const initialState = {
  appointments: [
    // Seed data so the demo has something to show on first load
    {
      id: 'apt-001',
      patientId: 'u1',
      patientName: 'Alice Johnson',
      doctorId: 'u2',
      doctorName: 'Dr. Robert Smith',
      specialty: 'General Medicine',
      date: '2026-12-05',
      time: '10:00 AM',
      reason: 'Annual check-up',
      status: 'pending', // 'pending' | 'accepted' | 'rejected' | 'completed'
      createdAt: '2026-12-03T08:00:00Z',
    },
  ],
}

let nextId = 2 // Simple counter for new appointment IDs

const appointmentSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    // Patient books a new appointment
    bookAppointment(state, action) {
      const appointment = {
        id: `apt-${String(nextId++).padStart(3, '0')}`,
        status: 'pending',
        createdAt: new Date().toISOString(),
        ...action.payload,
      }
      state.appointments.push(appointment)
    },

    // Doctor accepts an appointment
    acceptAppointment(state, action) {
      const apt = state.appointments.find(a => a.id === action.payload)
      if (apt) apt.status = 'accepted'
    },

    // Doctor rejects an appointment
    rejectAppointment(state, action) {
      const apt = state.appointments.find(a => a.id === action.payload)
      if (apt) apt.status = 'rejected'
    },

    // Doctor marks appointment as completed
    completeAppointment(state, action) {
      const apt = state.appointments.find(a => a.id === action.payload)
      if (apt) apt.status = 'completed'
    },

    // Doctor cancels a previously accepted appointment
    cancelAppointment(state, action) {
      const apt = state.appointments.find(a => a.id === action.payload)
      if (apt) apt.status = 'cancelled'
    },
  },
})

export const {
  bookAppointment,
  acceptAppointment,
  rejectAppointment,
  completeAppointment,
  cancelAppointment,
} = appointmentSlice.actions

export default appointmentSlice.reducer
