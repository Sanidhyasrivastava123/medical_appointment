import federation from '@originjs/vite-plugin-federation'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Shell-app is the HOST. It loads patient-mfe and doctor-mfe as remote modules
// at runtime via Module Federation. The remote entry URLs point to the dev servers
// of the MFE apps (ports 3001 and 3002).
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shell',
      remotes: {
        // These URLs are where the MFE dev servers expose their remote entry file.
        // During development, start patient-mfe on :3001 and doctor-mfe on :3002 first.
        'patient-mfe': 'http://localhost:3001/assets/remoteEntry.js',
        'doctor-mfe': 'http://localhost:3002/assets/remoteEntry.js',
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
    port: 3000,
  },
  // esnext is required by @originjs/vite-plugin-federation for top-level await
  build: {
    target: 'esnext',
    minify: false,
  },
})
