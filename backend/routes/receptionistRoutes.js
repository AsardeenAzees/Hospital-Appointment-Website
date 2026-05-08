import express from "express";
import {
  getReceptionistAppointments,
  getReceptionistDashboard,
  getReceptionistDoctors
} from "../controllers/receptionistController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect, authorize("receptionist"));

router.get("/dashboard", getReceptionistDashboard);
router.get("/appointments", getReceptionistAppointments);
router.get("/doctors", getReceptionistDoctors);

export default router;
