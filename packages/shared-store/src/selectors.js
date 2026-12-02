// Centralised selectors — both MFEs import from here so selector logic
// lives in one place and doesn't get duplicated.

// --- User selectors ---
export const selectCurrentUser = state => state.user.currentUser
export const selectAllUsers = state => state.user.users
export const selectDoctors = state =>
  state.user.users.filter(u => u.role === 'doctor')

// --- Appointment selectors ---
export const selectAllAppointments = state => state.appointments.appointments

export const selectAppointmentsForPatient = (state, patientId) =>
  state.appointments.appointments.filter(a => a.patientId === patientId)

export const selectAppointmentsForDoctor = (state, doctorId) =>
  state.appointments.appointments.filter(a => a.doctorId === doctorId)

export const selectPendingAppointmentsForDoctor = (state, doctorId) =>
  state.appointments.appointments.filter(
    a => a.doctorId === doctorId && a.status === 'pending'
  )

// --- Notification selectors ---
export const selectNotificationsForUser = (state, userId) =>
  state.notifications.notifications.filter(n => n.userId === userId)

export const selectUnreadCountForUser = (state, userId) =>
  state.notifications.notifications.filter(n => n.userId === userId && !n.read).length
