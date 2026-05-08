import express from "express";
import { loginByRole } from "../controllers/authController.js";
import validateRequest from "../middleware/validateRequest.js";
import { loginRules } from "./validators.js";

const router = express.Router();

router.post("/admin/login", loginRules, validateRequest, loginByRole("admin"));
router.post("/doctor/login", loginRules, validateRequest, loginByRole("doctor"));
router.post("/receptionist/login", loginRules, validateRequest, loginByRole("receptionist"));

export default router;
