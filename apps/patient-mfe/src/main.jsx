// Standalone entry point — only used when patient-mfe runs on its own (port 3001).
// When loaded via the shell, the shell uses PatientApp.jsx directly.
import React from 'react'
import ReactDOM from 'react-dom/client'
import PatientApp from './PatientApp.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PatientApp />
  </React.StrictMode>,
)
