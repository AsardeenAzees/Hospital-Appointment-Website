import Appointment from "../models/Appointment.js";

export const getDoctorDashboard = async (req, res) => {
  const [total, pending, approved, completed] = await Promise.all([
    Appointment.countDocuments({ doctor: req.user._id }),
    Appointment.countDocuments({ doctor: req.user._id, status: "Pending" }),
    Appointment.countDocuments({ doctor: req.user._id, status: "Approved" }),
    Appointment.countDocuments({ doctor: req.user._id, status: "Completed" })
  ]);
  res.json({ total, pending, approved, completed });
};

export const getDoctorAppointments = async (req, res) => {
  const appointments = await Appointment.find({ doctor: req.user._id })
    .populate("doctor", "name specialization")
    .sort({ appointmentDate: 1, appointmentTime: 1 });
  res.json(appointments);
};

export const completeAppointment = async (req, res) => {
  const appointment = await Appointment.findOneAndUpdate(
    { _id: req.params.id, doctor: req.user._id },
    { status: "Completed" },
    { new: true }
  ).populate("doctor", "name specialization");
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });
  res.json(appointment);
};
