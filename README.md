# Henna & Hue — Website (Customer-facing)

Public website: Home, About, Services, Gallery, Courses, Reviews, Contact, Login/Register,
Book Appointment, My Appointments.

## Setup
```bash
npm i
cp .env.example .env
npm run dev
```
Runs on http://localhost:5173 — make sure the backend API is running on http://localhost:5000
(or update VITE_API_URL / VITE_UPLOADS_URL in `.env`).

Visitors can browse everything freely, but must register/login to book an appointment.
