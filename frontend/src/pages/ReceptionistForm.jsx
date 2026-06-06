import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import Alert from "../components/Alert";
import AppLayout from "../components/AppLayout";
import PageHeader from "../components/PageHeader";
import { getError, isValidEmail, isValidPhone } from "../utils";

const empty = { name: "", email: "", phone: "", password: "" };

const ReceptionistForm = ({ edit = false }) => {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (edit) api.get(`/admin/receptionists/${id}`).then((res) => setForm({ ...res.data, password: "" })).catch((err) => setError(getError(err)));
  }, [edit, id]);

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
      if (edit && !payload.password) delete payload.password;
      if (edit) await api.put(`/admin/receptionists/${id}`, payload);
      else await api.post("/admin/receptionists", payload);
      navigate("/admin/receptionists");
    } catch (err) {
      setError(getError(err));
    }
  };

  return (
    <AppLayout>
      <PageHeader title={edit ? "Edit Receptionist" : "Add Receptionist"} />
      <form onSubmit={submit} className="panel max-w-3xl space-y-5">
        <Alert type="error" message={error} />
        <div className="grid gap-4 md:grid-cols-2">
          <div><label className="label">Full name</label><input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label">Email</label><input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><label className="label">Phone</label><input className="input" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div><label className="label">Password {edit && "(leave blank to keep current)"}</label><input className="input" type="password" required={!edit} minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        </div>
        <button className="btn-primary w-full sm:w-auto">{edit ? "Update Receptionist" : "Add Receptionist"}</button>
      </form>
    </AppLayout>
  );
};

export default ReceptionistForm;
