import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import api from "../api/axios";
import Alert from "../components/Alert";
import Navbar from "../components/Navbar";
import { getError, isValidEmail, isValidPhone, todayInput } from "../utils";

const initial = { patientName: "", patientEmail: "", patientPhone: "", doctor: "", appointmentDate: "", appointmentTime: "", reason: "" };

const BookAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/doctors/public").then((res) => setDoctors(res.data)).catch((err) => setError(getError(err)));
  }, []);

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!form.patientName.trim()) {
      setError("Patient name is required");
      return;
    }
    if (!isValidEmail(form.patientEmail)) {
      setError("Please enter a valid patient email");
      return;
    }
    if (!isValidPhone(form.patientPhone)) {
      setError("Please enter a valid patient phone number");
      return;
    }
    if (!form.doctor) {
      setError("Please select a doctor");
      return;
    }
    if (!form.appointmentDate) {
      setError("Appointment date is required");
      return;
    }
    if (form.appointmentDate < todayInput()) {
      setError("Appointment date cannot be in the past");
      return;
    }
    if (!form.appointmentTime) {
      setError("Appointment time is required");
      return;
    }
    if (!form.reason.trim()) {
      setError("Reason for appointment is required");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post("/appointments", form);
      setMessage(`Appointment booked successfully. Reference number: ${data.referenceNumber}`);
      setForm(initial);
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <form data-testid="appointment-form" onSubmit={submit} className="panel space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-hospital-600 text-white shadow-sm shadow-hospital-600/20">
              <CalendarDays size={24} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-hospital-700">Patient request</p>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">Book Appointment</h1>
              <p className="mt-1 text-sm leading-6 text-slate-600">Submit your details and receive a reference number.</p>
            </div>
          </div>
          <Alert type="success" message={message} />
          <Alert type="error" message={error} />
          <div className="grid gap-4 md:grid-cols-2">
            <div><label className="label">Patient name</label><input data-testid="patient-name" className="input" required value={form.patientName} onChange={(e) => update("patientName", e.target.value)} /></div>
            <div><label className="label">Patient email</label><input data-testid="patient-email" className="input" type="email" required value={form.patientEmail} onChange={(e) => update("patientEmail", e.target.value)} /></div>
            <div><label className="label">Patient phone</label><input data-testid="patient-phone" className="input" required value={form.patientPhone} onChange={(e) => update("patientPhone", e.target.value)} /></div>
            <div>
              <label className="label">Select doctor</label>
              <select data-testid="appointment-doctor" className="input" required value={form.doctor} onChange={(e) => update("doctor", e.target.value)}>
                <option value="">Choose a doctor</option>
                {doctors.map((doctor) => <option key={doctor._id} value={doctor._id}>{doctor.name} - {doctor.specialization}</option>)}
              </select>
            </div>
            <div><label className="label">Appointment date</label><input data-testid="appointment-date" className="input" type="date" min={todayInput()} required value={form.appointmentDate} onChange={(e) => update("appointmentDate", e.target.value)} /></div>
            <div><label className="label">Appointment time</label><input data-testid="appointment-time" className="input" type="time" required value={form.appointmentTime} onChange={(e) => update("appointmentTime", e.target.value)} /></div>
          </div>
          <div><label className="label">Reason for appointment</label><textarea data-testid="appointment-reason" className="input min-h-28" required value={form.reason} onChange={(e) => update("reason", e.target.value)} /></div>
          <button data-testid="book-appointment-submit" className="btn-primary w-full sm:w-auto" disabled={loading}>{loading ? "Booking..." : "Book Appointment"}</button>
        </form>
      </main>
    </div>
  );
};

export default BookAppointment;
