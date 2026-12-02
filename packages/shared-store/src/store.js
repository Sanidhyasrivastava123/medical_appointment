import { configureStore } from '@reduxjs/toolkit'
import appointmentReducer from './appointmentSlice.js'
import notificationReducer from './notificationSlice.js'
import userReducer from './userSlice.js'

// ONE store instance for the entire application.
// Module Federation's shared singleton config ensures this file is only
// evaluated once — the shell loads it, and both MFEs reuse the same instance.
const store = configureStore({
  reducer: {
    user: userReducer,
    appointments: appointmentReducer,
    notifications: notificationReducer,
  },
})

export default store
