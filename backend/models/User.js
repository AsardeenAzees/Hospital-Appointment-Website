import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ["admin", "doctor", "receptionist"], required: true },
    specialization: { type: String, trim: true },
    availableDays: [{ type: String, trim: true }],
    availableStartTime: { type: String, trim: true },
    availableEndTime: { type: String, trim: true },
    availableTime: { type: String, trim: true }
  },
  { timestamps: true }
);

userSchema.pre("save", function syncAvailableTime(next) {
  if (this.role === "doctor" && this.availableStartTime && this.availableEndTime) {
    this.availableTime = `${this.availableStartTime} - ${this.availableEndTime}`;
  }
  next();
});

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = function matchPassword(password) {
  return bcrypt.compare(password, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
