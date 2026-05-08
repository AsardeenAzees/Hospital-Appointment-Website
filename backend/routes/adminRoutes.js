import express from "express";
import {
  createDoctor,
  createReceptionist,
  deleteAppointment,
  deleteDoctor,
  deleteReceptionist,
  getDashboard,
  getDoctor,
  getReceptionist,
  listAppointments,
  listDoctors,
  listReceptionists,
  updateAppointmentStatus,
  updateDoctor,
  updateReceptionist
} from "../controllers/adminController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";
import {
  appointmentStatusRules,
  createDoctorRules,
  createReceptionistRules,
  doctorRules,
  receptionistRules
} from "./validators.js";

const router = express.Router();
router.use(protect, authorize("admin"));

router.get("/dashboard", getDashboard);
router.post("/doctors", createDoctorRules, validateRequest, createDoctor);
router.get("/doctors", listDoctors);
router.get("/doctors/:id", getDoctor);
router.put("/doctors/:id", doctorRules, validateRequest, updateDoctor);
router.delete("/doctors/:id", deleteDoctor);

router.post("/receptionists", createReceptionistRules, validateRequest, createReceptionist);
router.get("/receptionists", listReceptionists);
router.get("/receptionists/:id", getReceptionist);
router.put("/receptionists/:id", receptionistRules, validateRequest, updateReceptionist);
router.delete("/receptionists/:id", deleteReceptionist);

router.get("/appointments", listAppointments);
router.put("/appointments/:id/status", appointmentStatusRules, validateRequest, updateAppointmentStatus);
router.delete("/appointments/:id", deleteAppointment);

export default router;
