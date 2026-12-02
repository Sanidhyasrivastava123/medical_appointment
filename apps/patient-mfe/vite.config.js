import federation from '@originjs/vite-plugin-federation'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// patient-mfe is a REMOTE. It exposes its root App component so the shell
// can load it dynamically via React.lazy(). The filename 'remoteEntry.js'
// is the manifest the shell fetches to discover what this remote exposes.
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'patient-mfe',
      filename: 'remoteEntry.js',
      exposes: {
        // The shell imports this as: import('patient-mfe/PatientApp')
        './PatientApp': './src/PatientApp.jsx',
      },
      shared: {
        react: { singleton: true, requiredVersion: '^18.3.1' },
        'react-dom': { singleton: true, requiredVersion: '^18.3.1' },
        'react-router-dom': { singleton: true, requiredVersion: '^6.27.0' },
        'react-redux': { singleton: true, requiredVersion: '^9.1.2' },
        '@reduxjs/toolkit': { singleton: true, requiredVersion: '^2.3.0' },
        '@mediconnect/shared-store': { singleton: true },
      },
    }),
  ],
  server: {
    port: 3001,
    // Allow the shell (port 3000) to fetch remoteEntry.js from this dev server
    cors: true,
  },
  preview: {
    port: 3001,
    cors: true,
  },
  build: {
    target: 'esnext',
    minify: false,
  },
})
