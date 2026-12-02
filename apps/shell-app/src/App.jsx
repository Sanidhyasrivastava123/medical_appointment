import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Navbar, Loading } from '@mediconnect/shared-ui'
import HomePage from './pages/HomePage.jsx'
import RemoteErrorBoundary from './components/RemoteErrorBoundary.jsx'
import './App.css'

// React.lazy with dynamic import — Module Federation resolves these at runtime
// by fetching remoteEntry.js from each MFE dev server.
// The import paths ('patient-mfe/PatientApp') match the keys declared in
// the federation 'remotes' config and the 'exposes' config of each MFE.
const PatientApp = lazy(() => import('patient-mfe/PatientApp'))
const DoctorApp  = lazy(() => import('doctor-mfe/DoctorApp'))

export default function App() {
  return (
    <div className="app-shell">
      {/* Shared Navbar — always visible, reads from Redux store */}
      <Navbar />

      {/* Page content */}
      <div className="app-shell__body">
        <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage />} />

          {/* Patient MFE — loaded remotely, wrapped in error boundary + Suspense */}
          <Route
            path="/patient/*"
            element={
              <RemoteErrorBoundary remoteName="Patient Portal">
                <Suspense fallback={<Loading message="Loading Patient Portal…" />}>
                  <PatientApp />
                </Suspense>
              </RemoteErrorBoundary>
            }
          />

          {/* Doctor MFE — loaded remotely */}
          <Route
            path="/doctor/*"
            element={
              <RemoteErrorBoundary remoteName="Doctor Portal">
                <Suspense fallback={<Loading message="Loading Doctor Portal…" />}>
                  <DoctorApp />
                </Suspense>
              </RemoteErrorBoundary>
            }
          />

          {/* Unknown paths redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}
