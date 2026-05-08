import express from "express";
import { completeAppointment, getDoctorAppointments, getDoctorDashboard } from "../controllers/doctorController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect, authorize("doctor"));

router.get("/dashboard", getDoctorDashboard);
router.get("/appointments", getDoctorAppointments);
router.put("/appointments/:id/complete", completeAppointment);

export default router;
