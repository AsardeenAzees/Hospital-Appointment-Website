import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import Alert from "../components/Alert";
import AppLayout from "../components/AppLayout";
import PageHeader from "../components/PageHeader";
import { getError } from "../utils";

const dayOptions = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const empty = { name: "", email: "", phone: "", specialization: "", availableDays: [], availableTime: "", password: "" };

const DoctorForm = ({ edit = false }) => {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (edit) api.get(`/admin/doctors/${id}`).then((res) => setForm({ ...res.data, password: "" })).catch((err) => setError(getError(err)));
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
    try {
      const payload = { ...form };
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
          <div><label className="label">Available time</label><input className="input" required placeholder="09:00 AM - 01:00 PM" value={form.availableTime} onChange={(e) => setForm({ ...form, availableTime: e.target.value })} /></div>
          <div><label className="label">Password {edit && "(leave blank to keep current)"}</label><input className="input" type="password" required={!edit} minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        </div>
        <div>
          <label className="label">Available days</label>
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4">
            {dayOptions.map((day) => (
              <label key={day} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm">
                <input type="checkbox" checked={form.availableDays.includes(day)} onChange={() => updateDay(day)} /> {day}
              </label>
            ))}
          </div>
        </div>
        <button className="btn-primary">{edit ? "Update Doctor" : "Add Doctor"}</button>
      </form>
    </AppLayout>
  );
};

export default DoctorForm;
