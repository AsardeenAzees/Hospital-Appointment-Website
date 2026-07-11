import { expect, test } from "@playwright/test";
import { futureDate, seededAppointment, users } from "../fixtures/testData";

const apiUrl = process.env.API_BASE_URL || "http://127.0.0.1:5100/api";

test.describe("Public API tests", () => {
  test("public doctors endpoint returns seeded doctors without passwords", async ({ request }) => {
    const response = await request.get(`${apiUrl}/doctors/public`);
    expect(response.status()).toBe(200);

    const doctors = await response.json();
    expect(Array.isArray(doctors)).toBe(true);
    expect(doctors.length).toBeGreaterThanOrEqual(3);
    expect(doctors[0]).toEqual(expect.objectContaining({
      _id: expect.any(String),
      name: expect.any(String),
      role: "doctor",
      specialization: expect.any(String)
    }));
    expect(doctors[0]).not.toHaveProperty("password");
  });

  test("appointment creation endpoint creates a scheduled appointment", async ({ request }) => {
    const doctorsResponse = await request.get(`${apiUrl}/doctors/public`);
    const [doctor] = await doctorsResponse.json();

    const response = await request.post(`${apiUrl}/appointments`, {
      data: {
        patientName: "API QA Patient",
        patientEmail: `api.qa.${Date.now()}@example.com`,
        patientPhone: `076${Date.now().toString().slice(-7)}`,
        doctor: doctor._id,
        appointmentDate: futureDate(6),
        appointmentTime: "11:15",
        reason: "API appointment creation test"
      }
    });

    expect(response.status()).toBe(201);
    const appointment = await response.json();
    expect(appointment).toEqual(expect.objectContaining({
      referenceNumber: expect.stringMatching(/^AK-/),
      patientName: "API QA Patient",
      status: "Scheduled"
    }));
    expect(appointment.doctor).toEqual(expect.objectContaining({
      name: doctor.name,
      specialization: doctor.specialization
    }));
  });

  test("appointment status endpoint searches by reference number", async ({ request }) => {
    const response = await request.get(`${apiUrl}/appointments/status/${seededAppointment.referenceNumber}`);
    expect(response.status()).toBe(200);

    const appointments = await response.json();
    expect(Array.isArray(appointments)).toBe(true);
    expect(appointments[0]).toEqual(expect.objectContaining({
      referenceNumber: seededAppointment.referenceNumber,
      patientName: seededAppointment.patientName,
      status: expect.any(String)
    }));
  });

  test("admin login endpoint returns token and admin user", async ({ request }) => {
    const response = await request.post(`${apiUrl}/auth/admin/login`, {
      data: {
        email: users.admin.email,
        password: users.admin.password
      }
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toEqual(expect.any(String));
    expect(body.user).toEqual(expect.objectContaining({
      email: users.admin.email,
      role: "admin"
    }));
  });

  test("invalid login and invalid appointment requests return validation errors", async ({ request }) => {
    const invalidLogin = await request.post(`${apiUrl}/auth/admin/login`, {
      data: {
        email: users.admin.email,
        password: "wrong-password"
      }
    });
    expect(invalidLogin.status()).toBe(401);
    await expect(invalidLogin.json()).resolves.toEqual(expect.objectContaining({
      message: "Invalid email or password"
    }));

    const invalidAppointment = await request.post(`${apiUrl}/appointments`, {
      data: {
        patientName: "",
        patientEmail: "not-an-email",
        patientPhone: "abc"
      }
    });
    expect(invalidAppointment.status()).toBe(400);
    const body = await invalidAppointment.json();
    expect(body.errors).toEqual(expect.arrayContaining([
      expect.objectContaining({ msg: "Patient name is required" }),
      expect.objectContaining({ msg: "Valid email is required" }),
      expect.objectContaining({ msg: "Valid phone number is required" })
    ]));
  });
});
