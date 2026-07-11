export const users = {
  admin: {
    email: "admin@akhospital.com",
    password: "admin123",
    dashboard: "/admin/dashboard",
    heading: "Admin Dashboard"
  },
  doctor: {
    email: "nimal@akhospital.com",
    password: "doctor123",
    dashboard: "/doctor/dashboard",
    heading: "Doctor Dashboard"
  },
  receptionist: {
    email: "reception@akhospital.com",
    password: "reception123",
    dashboard: "/receptionist/dashboard",
    heading: "Receptionist Dashboard"
  }
};

export const seededAppointment = {
  referenceNumber: "AK-SEED-1001",
  phone: "0771234567",
  patientName: "Ayesha Kumari"
};

export const futureDate = (daysFromToday = 5) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return date.toISOString().slice(0, 10);
};
