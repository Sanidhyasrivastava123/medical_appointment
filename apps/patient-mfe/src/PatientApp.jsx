import { Routes, Route, Navigate } from 'react-router-dom'
import PatientSidebar from './components/PatientSidebar.jsx'
import PatientDashboard from './pages/PatientDashboard.jsx'
import BookAppointment from './pages/BookAppointment.jsx'
import AppointmentList from './pages/AppointmentList.jsx'
import PatientNotifications from './pages/PatientNotifications.jsx'
import HealthTipsPage from './pages/HealthTipsPage.jsx'
import './PatientApp.css'

/**
 * PatientApp — the root component exposed via Module Federation.
 *
 * The shell mounts this at /patient/* so all routes here are relative
 * to that prefix. The Routes below match the remaining path after /patient.
 *
 * Layout: fixed sidebar on the left, page content on the right.
 */
export default function PatientApp() {
  return (
    <div className="patient-app">
      <PatientSidebar />
      <main className="patient-app__content">
        <Routes>
          <Route index element={<PatientDashboard />} />
          <Route path="book" element={<BookAppointment />} />
          <Route path="appointments" element={<AppointmentList />} />
          <Route path="health-tips" element={<HealthTipsPage />} />
          <Route path="notifications" element={<PatientNotifications />} />
          {/* Catch-all: redirect unknown patient paths to dashboard */}
          <Route path="*" element={<Navigate to="/patient" replace />} />
        </Routes>
      </main>
    </div>
  )
}
