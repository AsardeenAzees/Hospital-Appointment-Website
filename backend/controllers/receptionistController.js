import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

export const getReceptionistDashboard = async (req, res) => {
  const [totalAppointments, pendingAppointments, approvedAppointments, totalDoctors] = await Promise.all([
    Appointment.countDocuments(),
    Appointment.countDocuments({ status: "Pending" }),
    Appointment.countDocuments({ status: "Approved" }),
    User.countDocuments({ role: "doctor" })
  ]);
  res.json({ totalAppointments, pendingAppointments, approvedAppointments, totalDoctors });
};

export const getReceptionistAppointments = async (req, res) => {
  const { search = "", status = "" } = req.query;
  const query = status ? { status } : {};
  const appointments = await Appointment.find(query).populate("doctor", "name specialization").sort("-createdAt");
  const normalized = search.toLowerCase();
  const filtered = normalized
    ? appointments.filter(
        (item) =>
          item.patientName.toLowerCase().includes(normalized) ||
          item.patientPhone.includes(normalized) ||
          item.doctor?.name?.toLowerCase().includes(normalized)
      )
    : appointments;
  res.json(filtered);
};

export const getReceptionistDoctors = async (req, res) => {
  const doctors = await User.find({ role: "doctor" }).select("-password").sort("name");
  res.json(doctors);
};
