import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    referenceNumber: { type: String, required: true, unique: true },
    patientName: { type: String, required: true, trim: true },
    patientEmail: { type: String, required: true, lowercase: true, trim: true },
    patientPhone: { type: String, required: true, trim: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    appointmentDate: { type: Date, required: true },
    appointmentTime: { type: String, required: true },
    reason: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["Scheduled", "Pending", "Approved", "Rejected", "Completed"],
      default: "Scheduled"
    }
  },
  { timestamps: true }
);

const Appointment = mongoose.model("Appointment", appointmentSchema);
export default Appointment;
