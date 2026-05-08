import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

const withoutPassword = "-password";

export const getDashboard = async (req, res) => {
  const [totalDoctors, totalReceptionists, totalAppointments, pendingAppointments, approvedAppointments] =
    await Promise.all([
      User.countDocuments({ role: "doctor" }),
      User.countDocuments({ role: "receptionist" }),
      Appointment.countDocuments(),
      Appointment.countDocuments({ status: "Pending" }),
      Appointment.countDocuments({ status: "Approved" })
    ]);

  res.json({ totalDoctors, totalReceptionists, totalAppointments, pendingAppointments, approvedAppointments });
};

const createStaff = (role) => async (req, res) => {
  const exists = await User.findOne({ email: req.body.email?.toLowerCase() });
  if (exists) return res.status(409).json({ message: "Email already exists" });
  const user = await User.create({ ...req.body, role });
  const result = await User.findById(user._id).select(withoutPassword);
  res.status(201).json(result);
};

const listStaff = (role) => async (req, res) => {
  const users = await User.find({ role }).select(withoutPassword).sort("name");
  res.json(users);
};

const getStaff = (role) => async (req, res) => {
  const user = await User.findOne({ _id: req.params.id, role }).select(withoutPassword);
  if (!user) return res.status(404).json({ message: "Record not found" });
  res.json(user);
};

const updateStaff = (role) => async (req, res) => {
  const user = await User.findOne({ _id: req.params.id, role });
  if (!user) return res.status(404).json({ message: "Record not found" });
  const currentPassword = user.password;

  if (req.body.email && req.body.email.toLowerCase() !== user.email) {
    const duplicate = await User.findOne({ email: req.body.email.toLowerCase(), _id: { $ne: user._id } });
    if (duplicate) return res.status(409).json({ message: "Email already exists" });
  }

  Object.assign(user, req.body);
  if (!req.body.password) user.password = currentPassword;
  await user.save();
  const result = await User.findById(user._id).select(withoutPassword);
  res.json(result);
};

const deleteStaff = (role) => async (req, res) => {
  const user = await User.findOne({ _id: req.params.id, role });
  if (!user) return res.status(404).json({ message: "Record not found" });
  if (role === "doctor") await Appointment.deleteMany({ doctor: user._id });
  await user.deleteOne();
  res.json({ message: "Record deleted successfully" });
};

export const createDoctor = createStaff("doctor");
export const listDoctors = listStaff("doctor");
export const getDoctor = getStaff("doctor");
export const updateDoctor = updateStaff("doctor");
export const deleteDoctor = deleteStaff("doctor");

export const createReceptionist = createStaff("receptionist");
export const listReceptionists = listStaff("receptionist");
export const getReceptionist = getStaff("receptionist");
export const updateReceptionist = updateStaff("receptionist");
export const deleteReceptionist = deleteStaff("receptionist");

export const listAppointments = async (req, res) => {
  const query = req.query.status ? { status: req.query.status } : {};
  const appointments = await Appointment.find(query).populate("doctor", "name specialization").sort("-createdAt");
  res.json(appointments);
};

export const updateAppointmentStatus = async (req, res) => {
  const { status } = req.body;
  if (!["Pending", "Approved", "Rejected", "Completed"].includes(status)) {
    return res.status(400).json({ message: "Invalid appointment status" });
  }
  const appointment = await Appointment.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate(
    "doctor",
    "name specialization"
  );
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });
  res.json(appointment);
};

export const deleteAppointment = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });
  await appointment.deleteOne();
  res.json({ message: "Appointment deleted successfully" });
};
