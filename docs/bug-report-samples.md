# Bug Report Samples

## BR-001 - Invalid Phone Number Accepted on Appointment Booking

Severity: Medium

Priority: High

Environment: Local Chrome, Vite frontend, Express API, MongoDB test database

Steps to reproduce:

1. Open `/book-appointment`.
2. Fill patient name and valid email.
3. Enter `abc` as the phone number.
4. Select a doctor, future date, time, and reason.
5. Submit the form.

Expected result:

The form blocks submission and shows a clear phone validation message.

Actual result:

Appointment is created with an invalid phone number.

Note:

This is a sample portfolio bug format. The current implementation validates phone numbers on frontend and backend.

## BR-002 - Protected Admin Dashboard Accessible Without Login

Severity: Critical

Priority: High

Environment: Local Chrome, fresh browser context

Steps to reproduce:

1. Clear local storage.
2. Open `/admin/dashboard`.

Expected result:

User is redirected to `/admin/login`.

Actual result:

Admin dashboard is visible without authentication.

Note:

This is a sample security/role-based access bug. The current implementation redirects unauthenticated users.

## BR-003 - Appointment Status Search Does Not Show Seeded Appointment

Severity: Medium

Priority: Medium

Environment: Local test database after running `npm run seed`

Steps to reproduce:

1. Open `/appointment-status`.
2. Search for `AK-SEED-1001`.

Expected result:

Appointment for Ayesha Kumari is displayed.

Actual result:

No appointment is found.

Possible cause:

Seed data did not run, API is connected to the wrong database, or the search endpoint is not matching reference numbers.
