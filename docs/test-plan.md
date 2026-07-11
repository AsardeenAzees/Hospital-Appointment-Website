# Test Plan - AK Hospital Virtual Appointment System

## Objective

Validate the core patient, staff authentication, role protection, and public API flows for the AK Hospital Virtual Appointment System using a mix of manual testing, Playwright E2E automation, and Playwright API tests.

## Scope

In scope:

- Public home page and navigation
- Patient appointment booking
- Patient appointment status search by reference number and phone number
- Admin, doctor, and receptionist login
- Role-protected route redirects
- Public doctors API
- Appointment creation API
- Appointment status API
- Authentication validation and negative API checks
- Regression and smoke coverage for main pages

Out of scope for the current automation layer:

- Visual pixel comparison
- Performance/load testing
- Email/SMS notification testing
- Third-party payment or production deployment verification

## Tools

- Playwright for browser E2E tests
- Playwright request API for API-style tests
- GitHub Actions for CI execution
- MongoDB service in CI for isolated test data
- Existing seed script for deterministic users, doctors, and sample appointments

## Test Data

Seeded credentials:

- Admin: `admin@akhospital.com` / `admin123`
- Doctor: `nimal@akhospital.com` / `doctor123`
- Receptionist: `reception@akhospital.com` / `reception123`

Seeded appointment:

- Reference number: `AK-SEED-1001`
- Phone: `0771234567`

## Entry Criteria

- Backend dependencies installed
- Frontend dependencies installed
- MongoDB available
- `.env` or CI environment variables configured
- Seed script runs successfully
- Playwright can bind test ports `5100` and `5174`

## Exit Criteria

- Frontend build passes
- Backend can start with test environment values
- Playwright E2E tests pass
- Playwright API tests pass
- Playwright HTML report is generated locally or uploaded in CI
