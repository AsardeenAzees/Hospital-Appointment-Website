import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

export const getReceptionistDashboard = async (req, res) => {
  const [totalAppointments, scheduledAppointments, completedAppointments, totalDoctors] = await Promise.all([
    Appointment.countDocuments(),
    Appointment.countDocuments({ status: { $in: ["Scheduled", "Pending", "Approved"] } }),
    Appointment.countDocuments({ status: "Completed" }),
    User.countDocuments({ role: "doctor" })
  ]);
  res.json({
    totalAppointments,
    pendingAppointments: scheduledAppointments,
    approvedAppointments: completedAppointments,
    scheduledAppointments,
    completedAppointments,
    totalDoctors
  });
};

export const getReceptionistAppointments = async (req, res) => {
  const { search = "", status = "" } = req.query;
  const query =
    status === "Scheduled"
      ? { status: { $in: ["Scheduled", "Pending", "Approved"] } }
      : status
        ? { status }
        : {};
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
