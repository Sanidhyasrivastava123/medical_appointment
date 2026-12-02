// Standalone entry point — only used when doctor-mfe runs on its own (port 3002).
// When loaded via the shell, the shell uses DoctorApp.jsx directly.
import React from 'react'
import ReactDOM from 'react-dom/client'
import DoctorApp from './DoctorApp.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DoctorApp />
  </React.StrictMode>,
)
