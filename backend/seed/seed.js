import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

dotenv.config();
await connectDB();

await Appointment.deleteMany();
await User.deleteMany();

const admin = await User.create({
  name: "System Admin",
  email: "admin@abchospital.com",
  phone: "0112223333",
  password: "admin123",
  role: "admin"
});

const doctors = await User.create([
  {
    name: "Dr. Nimal Perera",
    email: "nimal@abchospital.com",
    phone: "0711111111",
    password: "doctor123",
    role: "doctor",
    specialization: "Cardiology",
    availableDays: ["Monday", "Wednesday", "Friday"],
    availableStartTime: "09:00",
    availableEndTime: "13:00"
  },
  {
    name: "Dr. Sarah Fernando",
    email: "sarah@abchospital.com",
    phone: "0722222222",
    password: "doctor123",
    role: "doctor",
    specialization: "Pediatrics",
    availableDays: ["Tuesday", "Thursday"],
    availableStartTime: "10:00",
    availableEndTime: "15:00"
  },
  {
    name: "Dr. Kamal Silva",
    email: "kamal@abchospital.com",
    phone: "0733333333",
    password: "doctor123",
    role: "doctor",
    specialization: "Dermatology",
    availableDays: ["Monday", "Thursday", "Saturday"],
    availableStartTime: "14:00",
    availableEndTime: "18:00"
  }
]);

await User.create({
  name: "Rashmi Reception",
  email: "reception@abchospital.com",
  phone: "0744444444",
  password: "reception123",
  role: "receptionist"
});

const future = new Date();
future.setDate(future.getDate() + 2);
const futureTwo = new Date();
futureTwo.setDate(futureTwo.getDate() + 4);
const futureThree = new Date();
futureThree.setDate(futureThree.getDate() + 6);

await Appointment.create([
  {
    referenceNumber: "ABC-SEED-1001",
    patientName: "Ayesha Kumari",
    patientEmail: "ayesha@example.com",
    patientPhone: "0771234567",
    doctor: doctors[0]._id,
    appointmentDate: future,
    appointmentTime: "09:30",
    reason: "Chest pain consultation",
    status: "Scheduled"
  },
  {
    referenceNumber: "ABC-SEED-1002",
    patientName: "Dinesh Ramanayake",
    patientEmail: "dinesh@example.com",
    patientPhone: "0779876543",
    doctor: doctors[1]._id,
    appointmentDate: futureTwo,
    appointmentTime: "11:00",
    reason: "Child fever follow-up",
    status: "Scheduled"
  },
  {
    referenceNumber: "ABC-SEED-1003",
    patientName: "Mali Wijesinghe",
    patientEmail: "mali@example.com",
    patientPhone: "0765554444",
    doctor: doctors[2]._id,
    appointmentDate: futureThree,
    appointmentTime: "15:30",
    reason: "Skin rash treatment",
    status: "Completed"
  }
]);

console.log("Seed data created successfully");
console.log("Admin: admin@abchospital.com / admin123");
console.log("Doctor: nimal@abchospital.com / doctor123");
console.log("Receptionist: reception@abchospital.com / reception123");
await mongoose.connection.close();
