import { body } from "express-validator";

const phoneRegex = /^[0-9+\-\s]{7,15}$/;

export const loginRules = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required")
];

export const doctorRules = [
  body("name").trim().notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("phone").matches(phoneRegex).withMessage("Valid phone number is required"),
  body("specialization").trim().notEmpty().withMessage("Specialization is required"),
  body("availableDays").isArray({ min: 1 }).withMessage("At least one available day is required"),
  body("availableTime").trim().notEmpty().withMessage("Available time is required"),
  body("password").optional({ checkFalsy: true }).isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
];

export const createDoctorRules = [
  body("name").trim().notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("phone").matches(phoneRegex).withMessage("Valid phone number is required"),
  body("specialization").trim().notEmpty().withMessage("Specialization is required"),
  body("availableDays").isArray({ min: 1 }).withMessage("At least one available day is required"),
  body("availableTime").trim().notEmpty().withMessage("Available time is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
];

export const receptionistRules = [
  body("name").trim().notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("phone").matches(phoneRegex).withMessage("Valid phone number is required"),
  body("password").optional({ checkFalsy: true }).isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
];

export const createReceptionistRules = [
  body("name").trim().notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("phone").matches(phoneRegex).withMessage("Valid phone number is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
];

export const appointmentRules = [
  body("patientName").trim().notEmpty().withMessage("Patient name is required"),
  body("patientEmail").isEmail().withMessage("Valid email is required"),
  body("patientPhone").matches(phoneRegex).withMessage("Valid phone number is required"),
  body("doctor").isMongoId().withMessage("Doctor is required"),
  body("appointmentDate")
    .isISO8601()
    .withMessage("Valid appointment date is required")
    .custom((value) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (new Date(value) < today) throw new Error("Appointment date cannot be in the past");
      return true;
    }),
  body("appointmentTime").notEmpty().withMessage("Appointment time is required"),
  body("reason").trim().notEmpty().withMessage("Reason is required")
];
