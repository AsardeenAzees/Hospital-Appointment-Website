import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

const buildReference = () => `ABC-${Date.now().toString().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`;

export const getPublicDoctors = async (req, res) => {
  const doctors = await User.find({ role: "doctor" }).select("-password").sort("name");
  res.json(doctors);
};

export const createAppointment = async (req, res) => {
  const { patientName, patientEmail, patientPhone, doctor, appointmentDate, appointmentTime, reason } = req.body;
  const selectedDoctor = await User.findOne({ _id: doctor, role: "doctor" });
  if (!selectedDoctor) return res.status(404).json({ message: "Doctor not found" });

  const appointment = await Appointment.create({
    referenceNumber: buildReference(),
    patientName,
    patientEmail,
    patientPhone,
    doctor,
    appointmentDate,
    appointmentTime,
    reason,
    status: "Scheduled"
  });

  const populated = await appointment.populate("doctor", "name specialization");
  res.status(201).json(populated);
};

export const getAppointmentStatus = async (req, res) => {
  const term = req.params.referenceOrPhone;
  const appointments = await Appointment.find({
    $or: [{ referenceNumber: term }, { patientPhone: term }]
  })
    .populate("doctor", "name specialization")
    .sort("-createdAt");

  if (!appointments.length) return res.status(404).json({ message: "No appointment found" });
  res.json(appointments);
};
