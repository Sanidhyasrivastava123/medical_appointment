import { Routes, Route, Navigate } from 'react-router-dom'
import DoctorSidebar from './components/DoctorSidebar.jsx'
import DoctorDashboard from './pages/DoctorDashboard.jsx'
import DoctorAppointments from './pages/DoctorAppointments.jsx'
import DoctorNotifications from './pages/DoctorNotifications.jsx'
import './DoctorApp.css'

/**
 * DoctorApp — the root component exposed via Module Federation.
 *
 * The shell mounts this at /doctor/* so all routes here are relative
 * to that prefix. Same layout as PatientApp: sidebar + content area.
 *
 * Color theme: green (healing / medical professional), vs. blue for patients.
 */
export default function DoctorApp() {
  return (
    <div className="doctor-app">
      <DoctorSidebar />
      <main className="doctor-app__content">
        <Routes>
          <Route index element={<DoctorDashboard />} />
          <Route path="appointments" element={<DoctorAppointments />} />
          <Route path="notifications" element={<DoctorNotifications />} />
          {/* Catch-all: redirect unknown doctor paths to dashboard */}
          <Route path="*" element={<Navigate to="/doctor" replace />} />
        </Routes>
      </main>
    </div>
  )
}
