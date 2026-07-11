# AK Hospital Virtual Appointment System

AK Hospital Virtual Appointment System is a complete MERN stack web application for managing virtual hospital appointments. Patients can book appointments and check their status, doctors can view and complete their own appointments, receptionists can search appointment records and view doctors, and admins can manage staff and appointment approvals.

## Features

- Public home page with booking, status search, and role login links
- Patient appointment booking with generated reference number
- Patient appointment status search by reference number or phone number
- JWT authentication for admin, doctor, and receptionist users
- Role-protected React routes and Express API middleware
- Admin dashboard summary cards
- Admin doctor CRUD
- Admin receptionist CRUD
- Admin appointment approval, rejection, filtering, and deletion
- Doctor dashboard and appointment completion
- Receptionist dashboard, appointment search/filtering, and doctor list
- Frontend and backend validation for required fields, email, phone, date, password length, and duplicate staff email
- Responsive Tailwind CSS interface for mobile, tablet, and desktop

## Technologies Used

- React with Vite
- React Router
- Axios
- Tailwind CSS
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- cors
- express-validator

## Folder Structure

```text
Hospital-Appointment-Website/
|-- backend/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- seed/
|   |-- .env.example
|   |-- server.js
|   `-- package.json
|-- frontend/
|   |-- src/
|   |   |-- api/
|   |   |-- assets/
|   |   |-- components/
|   |   |-- context/
|   |   |-- pages/
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |   `-- index.css
|   |-- package.json
|   `-- vite.config.js
|-- README.md
`-- screenshots-folder-placeholder.txt
```

## Backend Setup

```bash
cd Hospital-Appointment-Website/backend
npm install
copy .env.example .env
npm run seed
npm run dev
```

For macOS/Linux, use:

```bash
cp .env.example .env
```

## Frontend Setup

```bash
cd Hospital-Appointment-Website/frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Hosted demo (production):

```text
https://hospital-appointment-website.vercel.app/
```

Backend API URL:

```text
http://localhost:5000
```

## Environment Variables

Create `backend/.env` from `backend/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ak_hospital_virtual
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Create `frontend/.env` from `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

MongoDB must be running locally before running the seed script or backend server.

## Seed Data

Run this from the backend folder:

```bash
npm run seed
```

The seed script creates:

- One default admin
- Three sample doctors
- One sample receptionist
- Three sample appointments

## Login Credentials

Admin:

```text
email: admin@akhospital.com
password: admin123
```

Doctor:

```text
email: nimal@akhospital.com
password: doctor123
```

Receptionist:

```text
email: reception@akhospital.com
password: reception123
```

## QA Automation & Testing

This repository includes a QA/AQA portfolio layer with Playwright E2E tests, Playwright API tests, manual QA documentation, and GitHub Actions CI.

### What is tested

- Home page and main public page smoke coverage
- Patient appointment booking with valid data
- Booking validation for required and invalid fields
- Appointment status search by reference number and phone number
- Admin, doctor, and receptionist login with seeded credentials
- Protected route redirects for unauthenticated visitors
- Public doctors API
- Appointment creation API
- Appointment status API
- Admin login API
- Invalid login and invalid appointment request validation

### Tools used

- Playwright for browser E2E automation
- Playwright request testing for API/Postman-style checks
- GitHub Actions for CI
- MongoDB test database seeded with `backend/seed/seed.js`

### Run tests locally

Install dependencies once:

```bash
npm install
cd backend && npm install
cd ../frontend && npm install
cd ..
```

Start MongoDB locally, then run all Playwright tests from the project root:

```bash
npm run test:e2e
```

Run only API tests:

```bash
npm run test:api
```

Open Playwright UI mode:

```bash
npm run test:e2e:ui
```

The test runner reseeds an isolated MongoDB database named `ak_hospital_virtual_test` before execution. Playwright starts the backend at `http://127.0.0.1:5100` and the frontend at `http://127.0.0.1:5174`, so the automation does not interfere with the normal local dev ports.

### GitHub Actions CI

The workflow is located at `.github/workflows/playwright.yml`. It runs on pushes and pull requests to `main`.

CI performs these steps:

- Installs root, backend, and frontend dependencies
- Starts a MongoDB service container
- Installs the Chromium Playwright browser
- Seeds the test database through Playwright global setup
- Starts local backend and frontend services through Playwright
- Runs E2E and API tests
- Uploads the Playwright HTML report as an artifact

CI uses safe test-only environment values and does not depend on production Vercel or Render URLs.

### Test credentials

Use the seeded users for manual and automated testing:

```text
Admin: admin@akhospital.com / admin123
Doctor: nimal@akhospital.com / doctor123
Receptionist: reception@akhospital.com / reception123
```

### QA documentation

Manual QA and portfolio documents are available in the `docs/` folder:

- `docs/test-plan.md`
- `docs/test-cases.md`
- `docs/bug-report-samples.md`
- `docs/regression-checklist.md`
- `docs/qa-summary.md`

After a local or CI run, the Playwright HTML report is generated in `playwright-report/`.

## Free Deployment Guide: Render Backend and Vercel Frontend

This project is ready to deploy as a monorepo:

- `backend/` deploys to Render as a Node.js Web Service.
- `frontend/` deploys to Vercel as a Vite React app.
- MongoDB should be hosted on MongoDB Atlas free tier.

### 1. Push the project to GitHub

1. Create a new GitHub repository.
2. Open a terminal in the project root.
3. Run:

```bash
git add .
git commit -m "Prepare AK Hospital app for deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

If `remote origin already exists`, use:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 2. Create a free MongoDB Atlas database

1. Go to `https://www.mongodb.com/atlas`.
2. Create a free account or sign in.
3. Create a free M0 cluster.
4. Create a database user:
   - Username: choose your own username
   - Password: choose a strong password and save it
5. Go to Network Access.
6. Add IP address `0.0.0.0/0` so Render can connect.
7. Go to Database, click Connect, choose Drivers, and copy the MongoDB URI.
8. The URI will look like:

```text
mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/ak_hospital_virtual?retryWrites=true&w=majority
```

Replace `USERNAME` and `PASSWORD` with your real Atlas database username and password.

### 3. Deploy the backend on Render

1. Go to `https://render.com`.
2. Sign in with GitHub.
3. Click New, then Web Service.
4. Select your GitHub repository.
5. Use these settings:

```text
Name: ak-hospital-api
Root Directory: backend
Runtime: Node
Build Command: npm install
Start Command: npm start
Plan: Free
```

6. Add these environment variables in Render:

```text
MONGO_URI=your MongoDB Atlas connection string
JWT_SECRET=any long random secret text
CLIENT_URL=http://localhost:5173
NODE_ENV=production
```

7. Click Deploy Web Service.
8. After deployment, copy your Render backend URL. It will look like:

```text
https://ak-hospital-api.onrender.com
```

9. Test this URL in your browser:

```text
https://ak-hospital-api.onrender.com
```

You should see:

```json
{ "message": "AK Hospital Virtual Appointment API" }
```

### 4. Seed the production database

Render free services do not run the seed script automatically. Use Render Shell:

1. Open your Render backend service.
2. Go to Shell.
3. Run:

```bash
npm run seed
```

This creates the default admin, doctors, receptionist, and sample appointments in MongoDB Atlas.

### 5. Deploy the frontend on Vercel

1. Go to `https://vercel.com`.
2. Sign in with GitHub.
3. Click Add New, then Project.
4. Import your GitHub repository.
5. Use these settings:

```text
Framework Preset: Vite
Root Directory: frontend
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

6. Add this environment variable in Vercel:

```text
VITE_API_URL=https://your-render-backend-url.onrender.com/api
```

Example:

```text
VITE_API_URL=https://ak-hospital-api.onrender.com/api
```

7. Click Deploy.
8. After deployment, copy your Vercel frontend URL. It will look like:

```text
https://ak-hospital.vercel.app
```

### 6. Update Render CORS after Vercel deploys

1. Go back to your Render backend service.
2. Open Environment.
3. Update `CLIENT_URL` to include your local frontend and deployed frontend:

```text
CLIENT_URL=http://localhost:5173,https://your-vercel-url.vercel.app
```

Example:

```text
CLIENT_URL=http://localhost:5173,https://ak-hospital.vercel.app
```

4. Save changes.
5. Render will redeploy automatically.

### 7. Final test

Open your Vercel URL and test:

1. Home page loads.
2. Book an appointment.
3. Search appointment status using the generated `AK-...` reference number.
4. Login as admin:

```text
email: admin@akhospital.com
password: admin123
```

5. Login as doctor:

```text
email: nimal@akhospital.com
password: doctor123
```

6. Login as receptionist:

```text
email: reception@akhospital.com
password: reception123
```

### Common beginner issues

- If the frontend says Network Error, check `VITE_API_URL` in Vercel. It must end with `/api`.
- If login fails after deploying, run `npm run seed` in Render Shell.
- If browser console shows CORS errors, update `CLIENT_URL` in Render with your exact Vercel URL.
- If Render backend is slow at first request, that is normal on the free plan because the service sleeps when inactive.
- After changing a Vercel environment variable, redeploy the frontend.
- After changing a Render environment variable, wait for Render to redeploy the backend.

## API Summary

Auth:

- `POST /api/auth/admin/login`
- `POST /api/auth/doctor/login`
- `POST /api/auth/receptionist/login`

Public:

- `GET /api/doctors/public`
- `POST /api/appointments`
- `GET /api/appointments/status/:referenceOrPhone`

Admin:

- `GET /api/admin/dashboard`
- `POST /api/admin/doctors`
- `GET /api/admin/doctors`
- `GET /api/admin/doctors/:id`
- `PUT /api/admin/doctors/:id`
- `DELETE /api/admin/doctors/:id`
- `POST /api/admin/receptionists`
- `GET /api/admin/receptionists`
- `GET /api/admin/receptionists/:id`
- `PUT /api/admin/receptionists/:id`
- `DELETE /api/admin/receptionists/:id`
- `GET /api/admin/appointments`
- `PUT /api/admin/appointments/:id/status`
- `DELETE /api/admin/appointments/:id`

Doctor:

- `GET /api/doctor/dashboard`
- `GET /api/doctor/appointments`
- `PUT /api/doctor/appointments/:id/complete`

Receptionist:

- `GET /api/receptionist/dashboard`
- `GET /api/receptionist/appointments`
- `GET /api/receptionist/doctors`

## Assessment Notes

- This project uses a single `User` collection with a `role` field for admins, doctors, and receptionists.
- Passwords are hashed with bcrypt before saving.
- JWT tokens are stored in `localStorage` on the frontend.
- React protected routes redirect users to the correct login page and prevent cross-role dashboard access.
- Appointment reference numbers are generated by the backend when patients book appointments.
- The UI uses Tailwind CSS utility classes and responsive tables/cards for college assessment clarity.


---

## Author

**Asardeen Azees**

QA Automation Enthusiast | Playwright | JavaScript | Manual Testing | API Testing

GitHub: [AsardeenAzees](https://github.com/AsardeenAzees)

LinkedIn: [asardeen-azees](https://www.linkedin.com/in/asardeen-azees/)

---

## License

This project is created for learning, portfolio, and QA automation practice purposes.