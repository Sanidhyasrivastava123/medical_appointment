import { createSlice } from '@reduxjs/toolkit'

// Notifications are written by one MFE and read by another.
// Example: doctor accepts an appointment → a notification appears in the patient dashboard.

const initialState = {
  notifications: [
    {
      id: 'notif-001',
      userId: 'u1', // who should see this notification
      message: 'Your appointment with Dr. Robert Smith is pending confirmation.',
      type: 'info', // 'info' | 'success' | 'warning' | 'error'
      read: false,
      createdAt: '2026-12-03T08:01:00Z',
    },
  ],
}

let nextNotifId = 2

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    // Add a new notification for a specific user
    addNotification(state, action) {
      const notification = {
        id: `notif-${String(nextNotifId++).padStart(3, '0')}`,
        read: false,
        createdAt: new Date().toISOString(),
        ...action.payload,
      }
      state.notifications.push(notification)
    },

    // Mark one notification as read
    markAsRead(state, action) {
      const notif = state.notifications.find(n => n.id === action.payload)
      if (notif) notif.read = true
    },

    // Mark all notifications for a user as read
    markAllAsRead(state, action) {
      const userId = action.payload
      state.notifications
        .filter(n => n.userId === userId)
        .forEach(n => { n.read = true })
    },

    // Remove a single notification
    removeNotification(state, action) {
      state.notifications = state.notifications.filter(n => n.id !== action.payload)
    },
  },
})

export const {
  addNotification,
  markAsRead,
  markAllAsRead,
  removeNotification,
} = notificationSlice.actions

export default notificationSlice.reducer
