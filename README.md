# MediConnect

A healthcare microfrontend application built with **Vite Module Federation**, **React**, **Redux Toolkit**, and **React Router**.

---

## Architecture

```
mediconnect/
├── apps/
│   ├── shell-app      ← Host (port 3000) — owns routing, Redux Provider, Navbar
│   ├── patient-mfe    ← Remote (port 3001) — exposes PatientApp
│   └── doctor-mfe     ← Remote (port 3002) — exposes DoctorApp
└── packages/
    ├── shared-store   ← Single Redux store (appointments, notifications, users)
    └── shared-ui      ← Reusable components (Navbar, Button, Card, Badge, Loading)
```

The shell loads the two MFEs at **runtime** via Module Federation. All three apps share a single Redux store instance — when a patient books an appointment, it appears in the doctor's queue instantly without any page refresh.

---

## Running the Project

You need **three terminals**. The MFEs must run via `npm run serve` (build → preview), **not** `npm run dev`. This is because `@originjs/vite-plugin-federation` only serves `remoteEntry.js` from the built `dist/assets/` folder — it is not available in Vite's dev server mode.

### Terminal 1 — Patient MFE (port 3001)
```bash
cd apps/patient-mfe
npm run serve
```
> This runs `vite build && vite preview --port 3001`

### Terminal 2 — Doctor MFE (port 3002)
```bash
cd apps/doctor-mfe
npm run serve
```
> This runs `vite build && vite preview --port 3002`

### Terminal 3 — Shell App (port 3000)
```bash
cd apps/shell-app
npm run dev
```

Then open: **http://localhost:3000**

> **Note:** When you change code in an MFE, stop its terminal, re-run `npm run serve`, then refresh the shell browser tab.

---

## Demo Workflow

1. Open **http://localhost:3000**
2. Click **Patient Portal** → you are Alice Johnson (patient)
3. Click **Book Appointment** → select Dr. Robert Smith → pick a date/time → submit
4. Navigate to **Doctor Portal** (top navbar) → the appointment appears immediately in the pending queue
5. Click **Accept** → a success notification is sent to Alice
6. Go back to **Patient Portal** → open **My Appointments** → status shows **accepted**
7. Open **Notifications** → see the confirmation message

This demonstrates live cross-MFE state sharing via the shared Redux store.

---

## Tech Stack

| Concern | Library |
|---|---|
| Microfrontend wiring | `@originjs/vite-plugin-federation` |
| State management | `@reduxjs/toolkit` + `react-redux` |
| Routing | `react-router-dom` v6 |
| UI framework | React 18 |
| Build tool | Vite 5 |
