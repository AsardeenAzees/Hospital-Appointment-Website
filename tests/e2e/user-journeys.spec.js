import { expect, test } from "@playwright/test";
import { futureDate, seededAppointment, users } from "../fixtures/testData";

const loginAs = async (page, role) => {
  const user = users[role];
  await page.goto(`/${role}/login`);
  await page.getByTestId("login-email").fill(user.email);
  await page.getByTestId("login-password").fill(user.password);
  await page.getByTestId("login-submit").click();
  await expect(page).toHaveURL(new RegExp(`${user.dashboard}$`));
  await expect(page.getByRole("heading", { name: user.heading })).toBeVisible();
};

const waitForDoctorOptions = async (page) => {
  await expect.poll(async () => page.getByTestId("appointment-doctor").locator("option").count()).toBeGreaterThan(1);
};

test.describe("Public patient journeys", () => {
  test("home page loads successfully", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "AK Hospital Virtual Appointment System" })).toBeVisible();
    await expect(page.getByRole("main").getByRole("link", { name: /Book Appointment/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Patient Appointment Status/i })).toBeVisible();
  });

  test("book appointment page opens", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Book Appointment/i }).first().click();
    await expect(page).toHaveURL(/\/book-appointment$/);
    await expect(page.getByRole("heading", { name: "Book Appointment" })).toBeVisible();
    await expect(page.getByTestId("appointment-form")).toBeVisible();
  });

  test("patient can submit an appointment with valid data", async ({ page }) => {
    const uniquePhone = `077${Date.now().toString().slice(-7)}`;

    await page.goto("/book-appointment");
    await waitForDoctorOptions(page);
    await page.getByTestId("patient-name").fill("QA Automation Patient");
    await page.getByTestId("patient-email").fill(`qa.patient.${Date.now()}@example.com`);
    await page.getByTestId("patient-phone").fill(uniquePhone);
    await page.getByTestId("appointment-doctor").selectOption({ index: 1 });
    await page.getByTestId("appointment-date").fill(futureDate());
    await page.getByTestId("appointment-time").fill("10:30");
    await page.getByTestId("appointment-reason").fill("Playwright end-to-end booking test");
    await page.getByTestId("book-appointment-submit").click();

    await expect(page.getByTestId("alert-success")).toContainText(/Appointment booked successfully/i);
    await expect(page.getByTestId("alert-success")).toContainText(/Reference number: AK-/i);
  });

  test("appointment booking validates required and invalid fields", async ({ page }) => {
    await page.goto("/book-appointment");
    await page.getByTestId("book-appointment-submit").click();
    await expect(page.getByTestId("patient-name")).not.toHaveJSProperty("validity.valid", true);

    await waitForDoctorOptions(page);
    await page.getByTestId("patient-name").fill("Invalid Phone Patient");
    await page.getByTestId("patient-email").fill("invalid.phone@example.com");
    await page.getByTestId("patient-phone").fill("abc");
    await page.getByTestId("appointment-doctor").selectOption({ index: 1 });
    await page.getByTestId("appointment-date").fill(futureDate());
    await page.getByTestId("appointment-time").fill("10:30");
    await page.getByTestId("appointment-reason").fill("Invalid phone validation test");
    await page.getByTestId("book-appointment-submit").click();

    await expect(page.getByTestId("alert-error")).toContainText("Please enter a valid patient phone number");
  });

  test("patient can search appointment status by reference number and phone number", async ({ page }) => {
    await page.goto("/appointment-status");
    await expect(page.getByRole("heading", { name: "Patient Appointment Status" })).toBeVisible();

    await page.getByTestId("appointment-status-search").fill(seededAppointment.referenceNumber);
    await page.getByTestId("appointment-status-submit").click();
    await expect(page.getByTestId("appointment-status-result")).toContainText(seededAppointment.patientName);
    await expect(page.getByTestId("appointment-status-result")).toContainText(seededAppointment.referenceNumber);

    await page.getByTestId("appointment-status-search").fill(seededAppointment.phone);
    await page.getByTestId("appointment-status-submit").click();
    await expect(page.getByTestId("appointment-status-result").first()).toContainText(seededAppointment.patientName);
  });
});

test.describe("Role-based authentication", () => {
  test("admin login works with seeded credentials", async ({ page }) => {
    await loginAs(page, "admin");
  });

  test("doctor login works with seeded credentials", async ({ page }) => {
    await loginAs(page, "doctor");
  });

  test("receptionist login works with seeded credentials", async ({ page }) => {
    await loginAs(page, "receptionist");
  });

  test("role-protected pages redirect visitors without login", async ({ page }) => {
    const protectedRoutes = [
      ["/admin/dashboard", "/admin/login"],
      ["/doctor/dashboard", "/doctor/login"],
      ["/receptionist/dashboard", "/receptionist/login"]
    ];

    for (const [protectedRoute, loginRoute] of protectedRoutes) {
      await page.goto(protectedRoute);
      await expect(page).toHaveURL(new RegExp(`${loginRoute}$`));
    }
  });
});

test.describe("Main page smoke coverage", () => {
  const pages = [
    ["/", "AK Hospital Virtual Appointment System"],
    ["/book-appointment", "Book Appointment"],
    ["/appointment-status", "Patient Appointment Status"],
    ["/admin/login", "Admin Login"],
    ["/doctor/login", "Doctor Login"],
    ["/receptionist/login", "Receptionist Login"]
  ];

  for (const [path, heading] of pages) {
    test(`${path} renders ${heading}`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    });
  }
});
