import federation from '@originjs/vite-plugin-federation'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// doctor-mfe is a REMOTE. It exposes its root App component so the shell
// can load it dynamically via React.lazy().
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'doctor-mfe',
      filename: 'remoteEntry.js',
      exposes: {
        // The shell imports this as: import('doctor-mfe/DoctorApp')
        './DoctorApp': './src/DoctorApp.jsx',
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
    port: 3002,
    cors: true,
  },
  preview: {
    port: 3002,
    cors: true,
  },
  build: {
    target: 'esnext',
    minify: false,
  },
})
