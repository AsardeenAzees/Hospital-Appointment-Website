# QA Summary

This project now includes a professional QA automation portfolio layer on top of the existing MERN application.

## Coverage Added

- Browser E2E tests for patient booking, appointment status search, login, protected route redirects, and smoke coverage.
- API tests for public doctors, appointment creation, appointment status lookup, admin login, invalid login, and invalid appointment validation.
- Manual QA documentation for test planning, test cases, bug reports, regression checks, and portfolio explanation.
- GitHub Actions CI workflow for local service startup, MongoDB test database, seeding, Playwright execution, and report upload.

## QA Skills Demonstrated

- Positive and negative test design
- Boundary and validation awareness
- Role-based access testing
- API contract testing
- Smoke and regression planning
- CI test execution with isolated test data
- Clear documentation suitable for QA/AQA interviews

## How to Run Locally

1. Start MongoDB locally.
2. Install dependencies in the root, backend, and frontend folders.
3. Run `npm run test:e2e` from the project root.

The Playwright global setup reseeds an isolated test database before running tests, so the seeded users and appointments are predictable without touching the normal local development database.
