import Appointment from "../models/Appointment.js";

export const getDoctorDashboard = async (req, res) => {
  const activeForDoctor = { doctor: req.user._id, status: { $nin: ["Rejected", "Completed"] } };
  const [total, pending, approved, completed] = await Promise.all([
    Appointment.countDocuments(activeForDoctor),
    Appointment.countDocuments({ doctor: req.user._id, status: { $in: ["Scheduled", "Pending", "Approved"] } }),
    Appointment.countDocuments({ doctor: req.user._id, status: { $in: ["Scheduled", "Approved"] } }),
    Appointment.countDocuments({ doctor: req.user._id, status: "Completed" })
  ]);
  res.json({ total, pending, approved, completed });
};

export const getDoctorAppointments = async (req, res) => {
  const appointments = await Appointment.find({ doctor: req.user._id, status: { $nin: ["Rejected", "Completed"] } })
    .populate("doctor", "name specialization")
    .sort({ appointmentDate: 1, appointmentTime: 1 });
  res.json(appointments);
};

export const getDoctorAppointmentHistory = async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const appointments = await Appointment.find({
    doctor: req.user._id,
    status: { $ne: "Rejected" },
    $or: [{ status: "Completed" }, { appointmentDate: { $lt: today } }]
  })
    .populate("doctor", "name specialization")
    .sort({ appointmentDate: -1, appointmentTime: -1 });

  const search = req.query.search?.trim().toLowerCase();
  if (!search) return res.json(appointments);

  const filtered = appointments.filter((appointment) => {
    const appointmentDate = appointment.appointmentDate?.toISOString().slice(0, 10) || "";
    return (
      appointment.patientName.toLowerCase().includes(search) ||
      appointment.patientPhone.includes(search) ||
      appointment.referenceNumber.toLowerCase().includes(search) ||
      appointment.reason.toLowerCase().includes(search) ||
      appointmentDate.includes(search)
    );
  });

  res.json(filtered);
};

export const completeAppointment = async (req, res) => {
  const appointment = await Appointment.findOneAndUpdate(
    { _id: req.params.id, doctor: req.user._id, status: { $nin: ["Rejected", "Completed"] } },
    { status: "Completed" },
    { new: true }
  ).populate("doctor", "name specialization");
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });
  res.json(appointment);
};
