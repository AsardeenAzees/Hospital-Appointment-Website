import { useState } from "react";
import api from "../api/axios";
import Alert from "../components/Alert";
import Navbar from "../components/Navbar";
import { formatDate, formatTime, getError, statusClass, statusLabel } from "../utils";

const AppointmentStatus = () => {
  const [term, setTerm] = useState("");
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  const search = async (event) => {
    event.preventDefault();
    setError("");
    setItems([]);
    if (!term.trim()) {
      setError("Enter a phone number or appointment reference number");
      return;
    }
    try {
      const { data } = await api.get(`/appointments/status/${encodeURIComponent(term)}`);
      setItems(data);
    } catch (err) {
      setError(getError(err));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <form onSubmit={search} className="panel mb-6">
          <h1 className="text-3xl font-bold text-slate-900">Patient Appointment Status</h1>
          <p className="mt-1 text-sm text-slate-600">Search using your phone number or appointment reference number.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input className="input" required value={term} onChange={(e) => setTerm(e.target.value)} placeholder="ABC-123456-7890 or phone number" />
            <button className="btn-primary">Search</button>
          </div>
        </form>
        <Alert type="error" message={error} />
        <div className="mt-4 grid gap-4">
          {items.map((item) => (
            <div className="panel" key={item._id}>
              <div className="flex flex-col justify-between gap-3 sm:flex-row">
                <div>
                  <p className="text-sm font-semibold text-slate-500">{item.referenceNumber}</p>
                  <h2 className="text-xl font-bold text-slate-900">{item.patientName}</h2>
                </div>
                <span className={`h-fit rounded-full px-3 py-1 text-xs font-bold ${statusClass(item.status)}`}>{statusLabel(item.status)}</span>
              </div>
              <div className="mt-4 grid gap-2 text-sm text-slate-600 md:grid-cols-2">
                <p><b>Doctor:</b> {item.doctor?.name}</p>
                <p><b>Date:</b> {formatDate(item.appointmentDate)}</p>
                <p><b>Time:</b> {formatTime(item.appointmentTime)}</p>
                <p><b>Reason:</b> {item.reason}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AppointmentStatus;
