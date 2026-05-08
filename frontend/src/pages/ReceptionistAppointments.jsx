import { useEffect, useState } from "react";
import api from "../api/axios";
import Alert from "../components/Alert";
import AppLayout from "../components/AppLayout";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { formatDate, formatTime, getError, statusClass, statusLabel } from "../utils";

const statuses = ["", "Scheduled", "Rejected", "Completed"];

const ReceptionistAppointments = () => {
  const [items, setItems] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    api.get("/receptionist/appointments", { params: { search, status: status || undefined } })
      .then((res) => setItems(res.data))
      .catch((err) => setError(getError(err)));
  }, [search, status]);

  return (
    <AppLayout>
      <PageHeader title="Receptionist Appointments" subtitle="Search by patient name, phone number, or doctor name." />
      <div className="panel mb-5 grid gap-3 md:grid-cols-[1fr_220px]">
        <input className="input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search appointments" />
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>{statuses.map((s) => <option key={s} value={s}>{s || "All statuses"}</option>)}</select>
      </div>
      <Alert type="error" message={error} />
      {!items ? <LoadingSpinner /> : items.length === 0 ? <div className="panel">No appointments found.</div> : (
        <div className="table-wrap">
          <table className="w-full min-w-[900px]">
            <thead><tr><th>Reference</th><th>Patient</th><th>Phone</th><th>Doctor</th><th>Date</th><th>Time</th><th>Reason</th><th>Status</th></tr></thead>
            <tbody>{items.map((item) => (
              <tr key={item._id}><td>{item.referenceNumber}</td><td>{item.patientName}<br /><span className="text-xs text-slate-500">{item.patientEmail}</span></td><td>{item.patientPhone}</td><td>{item.doctor?.name}</td><td>{formatDate(item.appointmentDate)}</td><td>{formatTime(item.appointmentTime)}</td><td>{item.reason}</td><td><span className={`rounded-full px-3 py-1 text-xs font-bold ${statusClass(item.status)}`}>{statusLabel(item.status)}</span></td></tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
};

export default ReceptionistAppointments;
