import express from "express";
import { createAppointment, getAppointmentStatus, getPublicDoctors } from "../controllers/publicController.js";
import validateRequest from "../middleware/validateRequest.js";
import { appointmentRules } from "./validators.js";

const router = express.Router();

router.get("/doctors/public", getPublicDoctors);
router.post("/appointments", appointmentRules, validateRequest, createAppointment);
router.get("/appointments/status/:referenceOrPhone", getAppointmentStatus);

export default router;
