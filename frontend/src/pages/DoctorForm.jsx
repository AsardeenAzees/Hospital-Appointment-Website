import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import Alert from "../components/Alert";
import AppLayout from "../components/AppLayout";
import PageHeader from "../components/PageHeader";
import { getError, isValidEmail, isValidPhone, parseLegacyAvailableTime } from "../utils";

const dayOptions = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const empty = {
  name: "",
  email: "",
  phone: "",
  specialization: "",
  availableDays: [],
  availableStartTime: "",
  availableEndTime: "",
  password: ""
};

const DoctorForm = ({ edit = false }) => {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (edit) {
      api
        .get(`/admin/doctors/${id}`)
        .then((res) => {
          const legacyTimes = parseLegacyAvailableTime(res.data.availableTime);
          setForm({ ...res.data, ...legacyTimes, password: "" });
        })
        .catch((err) => setError(getError(err)));
    }
  }, [edit, id]);

  const updateDay = (day) => {
    setForm((prev) => ({
      ...prev,
      availableDays: prev.availableDays.includes(day) ? prev.availableDays.filter((item) => item !== day) : [...prev.availableDays, day]
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (!form.name.trim()) {
      setError("Full name is required");
      return;
    }
    if (!isValidEmail(form.email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (!isValidPhone(form.phone)) {
      setError("Please enter a valid phone number");
      return;
    }
    if (!form.specialization.trim()) {
      setError("Specialization is required");
      return;
    }
    if (!form.availableDays.length) {
      setError("Select at least one available day");
      return;
    }
    if (!form.availableStartTime || !form.availableEndTime) {
      setError("Available start time and end time are required");
      return;
    }
    if (form.availableEndTime <= form.availableStartTime) {
      setError("Available end time must be after available start time");
      return;
    }
    if (!edit && form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (edit && form.password && form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    try {
      const payload = { ...form };
      delete payload.availableTime;
      if (edit && !payload.password) delete payload.password;
      if (edit) await api.put(`/admin/doctors/${id}`, payload);
      else await api.post("/admin/doctors", payload);
      navigate("/admin/doctors");
    } catch (err) {
      setError(getError(err));
    }
  };

  return (
    <AppLayout>
      <PageHeader title={edit ? "Edit Doctor" : "Add Doctor"} />
      <form onSubmit={submit} className="panel max-w-4xl space-y-5">
        <Alert type="error" message={error} />
        <div className="grid gap-4 md:grid-cols-2">
          <div><label className="label">Full name</label><input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label">Email</label><input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><label className="label">Phone</label><input className="input" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div><label className="label">Specialization</label><input className="input" required value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} /></div>
          <div><label className="label">Available start time</label><input className="input" type="time" required value={form.availableStartTime || ""} onChange={(e) => setForm({ ...form, availableStartTime: e.target.value })} /></div>
          <div><label className="label">Available end time</label><input className="input" type="time" required value={form.availableEndTime || ""} onChange={(e) => setForm({ ...form, availableEndTime: e.target.value })} /></div>
          <div><label className="label">Password {edit && "(leave blank to keep current)"}</label><input className="input" type="password" required={!edit} minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        </div>
        <div>
          <label className="label">Available days</label>
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4">
            {dayOptions.map((day) => (
              <label key={day} className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:border-hospital-200 hover:bg-hospital-50">
                <input className="h-4 w-4 rounded border-slate-300 text-hospital-600 focus:ring-hospital-500" type="checkbox" checked={form.availableDays.includes(day)} onChange={() => updateDay(day)} /> {day}
              </label>
            ))}
          </div>
        </div>
        <button className="btn-primary w-full sm:w-auto">{edit ? "Update Doctor" : "Add Doctor"}</button>
      </form>
    </AppLayout>
  );
};

export default DoctorForm;
