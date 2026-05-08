import { body } from "express-validator";

const phoneRegex = /^[0-9+\-\s]{7,15}$/;
const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

const startBeforeEnd = (value, { req }) => {
  if (!req.body.availableStartTime || !value) return true;
  if (value <= req.body.availableStartTime) {
    throw new Error("Available end time must be after available start time");
  }
  return true;
};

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
  body("availableStartTime").matches(timeRegex).withMessage("Available start time is required"),
  body("availableEndTime").matches(timeRegex).withMessage("Available end time is required").custom(startBeforeEnd),
  body("password").optional({ checkFalsy: true }).isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
];

export const createDoctorRules = [
  body("name").trim().notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("phone").matches(phoneRegex).withMessage("Valid phone number is required"),
  body("specialization").trim().notEmpty().withMessage("Specialization is required"),
  body("availableDays").isArray({ min: 1 }).withMessage("At least one available day is required"),
  body("availableStartTime").matches(timeRegex).withMessage("Available start time is required"),
  body("availableEndTime").matches(timeRegex).withMessage("Available end time is required").custom(startBeforeEnd),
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
  body("appointmentTime").matches(timeRegex).withMessage("Appointment time is required"),
  body("reason").trim().notEmpty().withMessage("Reason is required")
];

export const appointmentStatusRules = [
  body("status")
    .isIn(["Pending", "Approved", "Rejected", "Completed"])
    .withMessage("Invalid appointment status")
];
