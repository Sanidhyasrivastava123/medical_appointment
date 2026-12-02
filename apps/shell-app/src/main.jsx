import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from '@mediconnect/shared-store'
import App from './App.jsx'
import './index.css'

// The Provider wraps the entire app so the Redux store is available
// to both the shell and every remote MFE loaded via Module Federation.
// BrowserRouter is owned here — the MFEs use Routes (not BrowserRouter)
// so they participate in the same router instance.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)
