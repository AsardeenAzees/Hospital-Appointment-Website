import express from "express";
import {
  completeAppointment,
  getDoctorAppointmentHistory,
  getDoctorAppointments,
  getDoctorDashboard
} from "../controllers/doctorController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect, authorize("doctor"));

router.get("/dashboard", getDoctorDashboard);
router.get("/appointments", getDoctorAppointments);
router.get("/appointments/history", getDoctorAppointmentHistory);
router.put("/appointments/:id/complete", completeAppointment);

export default router;
