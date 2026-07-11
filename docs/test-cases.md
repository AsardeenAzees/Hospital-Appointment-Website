# Manual and Automated Test Cases

| ID | Type | Scenario | Steps | Expected Result | Automated |
| --- | --- | --- | --- | --- | --- |
| TC-001 | Smoke | Home page loads | Open `/` | Home heading and main action links are visible | Yes |
| TC-002 | Smoke | Book appointment page opens | Open `/book-appointment` | Booking form is visible | Yes |
| TC-003 | Positive | Submit appointment with valid data | Fill all required fields and submit | Success message shows generated `AK-` reference number | Yes |
| TC-004 | Negative | Required booking fields | Submit empty booking form | Browser/app validation blocks submission | Yes |
| TC-005 | Negative | Invalid patient phone | Enter non-phone value and submit | Error message is displayed | Yes |
| TC-006 | Positive | Search appointment by reference | Search `AK-SEED-1001` | Matching appointment status card is shown | Yes |
| TC-007 | Positive | Search appointment by phone | Search `0771234567` | Matching appointment status card is shown | Yes |
| TC-008 | Positive | Admin login | Login with seeded admin credentials | Admin dashboard is opened | Yes |
| TC-009 | Positive | Doctor login | Login with seeded doctor credentials | Doctor dashboard is opened | Yes |
| TC-010 | Positive | Receptionist login | Login with seeded receptionist credentials | Receptionist dashboard is opened | Yes |
| TC-011 | Role-based | Protected admin page without login | Open `/admin/dashboard` in a clean browser context | Redirects to `/admin/login` | Yes |
| TC-012 | Role-based | Protected doctor page without login | Open `/doctor/dashboard` in a clean browser context | Redirects to `/doctor/login` | Yes |
| TC-013 | Role-based | Protected receptionist page without login | Open `/receptionist/dashboard` in a clean browser context | Redirects to `/receptionist/login` | Yes |
| TC-014 | API | List public doctors | Send `GET /api/doctors/public` | Returns doctor list without passwords | Yes |
| TC-015 | API | Create appointment | Send valid `POST /api/appointments` | Returns `201`, scheduled status, reference number | Yes |
| TC-016 | API | Search appointment status | Send `GET /api/appointments/status/AK-SEED-1001` | Returns matching appointment array | Yes |
| TC-017 | API | Admin login | Send valid admin login request | Returns token and admin user object | Yes |
| TC-018 | API Negative | Invalid admin login | Send wrong password | Returns `401` with validation message | Yes |
| TC-019 | API Negative | Invalid appointment payload | Send missing/invalid fields | Returns `400` with field errors | Yes |

## Boundary Ideas for Future Expansion

- Minimum and maximum valid phone number lengths
- Appointment date as today's date
- Appointment date in the past
- Doctor availability edge times
- Duplicate staff email during admin staff creation
