# Regression Checklist

Run this checklist before sharing a release or pull request.

## Smoke

- Home page loads.
- Main navigation links work.
- Book appointment page loads.
- Appointment status page loads.
- Admin, doctor, and receptionist login pages load.

## Patient Booking

- Valid appointment can be submitted.
- Success message includes a generated reference number.
- Required fields are enforced.
- Invalid email is rejected.
- Invalid phone number is rejected.
- Past appointment dates are rejected.

## Appointment Status

- Search by reference number works.
- Search by phone number works.
- Empty search is blocked.
- Unknown reference returns a clear no-record message.

## Authentication and Roles

- Admin can log in with seeded credentials.
- Doctor can log in with seeded credentials.
- Receptionist can log in with seeded credentials.
- Protected pages redirect unauthenticated users.
- Users cannot access another role's dashboard.
- Logout clears session state.

## API

- `GET /api/doctors/public` returns doctors and excludes passwords.
- `POST /api/appointments` validates required fields.
- `POST /api/appointments` creates a scheduled appointment with valid data.
- `GET /api/appointments/status/:referenceOrPhone` returns matching records.
- Invalid login returns `401`.

## CI

- GitHub Actions installs backend, frontend, and root dependencies.
- MongoDB service starts successfully.
- Seed data runs before tests.
- Playwright browser is installed.
- Playwright report is uploaded as an artifact.
