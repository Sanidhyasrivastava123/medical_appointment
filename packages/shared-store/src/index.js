// Public API of @mediconnect/shared-store.
// Import everything from this file — do not import slice files directly.

// Axios API client & service functions
export { default as apiClient } from './apiClient.js'
export {
  fetchHealthTips,
  fetchHealthTipById,
  fetchProviders,
  fetchRemindersForUser,
} from './apiService.js'

export { default as store } from './store.js'

// Appointment actions & reducer
export {
  bookAppointment,
  acceptAppointment,
  rejectAppointment,
  completeAppointment,
  cancelAppointment,
} from './appointmentSlice.js'

// Notification actions & reducer
export {
  addNotification,
  markAsRead,
  markAllAsRead,
  removeNotification,
} from './notificationSlice.js'

// User actions & reducer
export { setCurrentUser } from './userSlice.js'

// Selectors
export {
  selectCurrentUser,
  selectAllUsers,
  selectDoctors,
  selectAllAppointments,
  selectAppointmentsForPatient,
  selectAppointmentsForDoctor,
  selectPendingAppointmentsForDoctor,
  selectNotificationsForUser,
  selectUnreadCountForUser,
} from './selectors.js'
