import { createSlice } from '@reduxjs/toolkit'

// Stores basic profile info only — no authentication, no tokens.
// The app pre-populates two mock users so the demo works without a login screen.
const initialState = {
  currentUser: {
    id: 'u1',
    name: 'Alice Johnson',
    role: 'patient', // 'patient' | 'doctor'
    email: 'alice@mediconnect.dev',
    avatarInitials: 'AJ',
  },
  // All users available in the system (mock data)
  users: [
    {
      id: 'u1',
      name: 'Alice Johnson',
      role: 'patient',
      email: 'alice@mediconnect.dev',
      avatarInitials: 'AJ',
    },
    {
      id: 'u2',
      name: 'Dr. Robert Smith',
      role: 'doctor',
      email: 'dr.smith@mediconnect.dev',
      avatarInitials: 'RS',
      specialty: 'General Medicine',
    },
    {
      id: 'u3',
      name: 'Dr. Priya Kapoor',
      role: 'doctor',
      email: 'dr.kapoor@mediconnect.dev',
      avatarInitials: 'PK',
      specialty: 'Cardiology',
    },
    {
      id: 'u4',
      name: 'Dr. James Lee',
      role: 'doctor',
      email: 'dr.lee@mediconnect.dev',
      avatarInitials: 'JL',
      specialty: 'Neurology',
    },
  ],
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Switch the active user (used by the role switcher in the navbar)
    setCurrentUser(state, action) {
      state.currentUser = action.payload
    },
  },
})

export const { setCurrentUser } = userSlice.actions
export default userSlice.reducer
