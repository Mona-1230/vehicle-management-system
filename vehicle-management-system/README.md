# Vehicle Management System

A React + Vite vehicle management dashboard adapted from the supplied restaurant-management project.

## Features
- Admin login
- Dashboard with fleet and service overview
- Vehicle registration, editing, deletion and status tracking
- Customer / vehicle-owner directory
- Service history with service type, date, cost, notes and progress status
- Completed service invoice summary and print support
- Search across the current section
- Browser `localStorage` persistence

## Run locally
1. Install Node.js 18 or newer.
2. Extract this ZIP and open the `vehicle-management-system` folder in VS Code.
3. Open a terminal in that folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL shown in the terminal.

## Demo login
- Email: `admin@autotrack.com`
- Password: `admin123`

## Data storage
This is a frontend prototype. Data is stored in the browser's localStorage and no backend/database is configured. Connect API endpoints and replace the localStorage helpers in `src/App.jsx` when integrating a backend.
