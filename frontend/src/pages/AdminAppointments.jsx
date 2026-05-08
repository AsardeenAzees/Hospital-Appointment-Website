import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/axios";
import Alert from "../components/Alert";
import AppLayout from "../components/AppLayout";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { formatDate, formatTime, getError, statusClass, statusLabel } from "../utils";

const statuses = ["", "Scheduled", "Rejected", "Completed"];

const AdminAppointments = () => {
  const [items, setItems] = useState(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const load = () => api.get("/admin/appointments", { params: { status: status || undefined } }).then((res) => setItems(res.data)).catch((err) => setError(getError(err)));
  useEffect(() => {
    load();
  }, [status]);

  const updateStatus = async (id, nextStatus) => {
    setError("");
    setMessage("");
    try {
      await api.put(`/admin/appointments/${id}/status`, { status: nextStatus });
      setMessage(nextStatus === "Rejected" ? "Appointment rejected successfully" : "Appointment scheduled successfully");
      load();
    } catch (err) {
      setError(getError(err));
    }
  };
  const remove = async (id) => {
    if (!confirm("Delete this appointment?")) return;
    await api.delete(`/admin/appointments/${id}`);
    load();
  };

  return (
    <AppLayout>
      <PageHeader title="Appointment Management" action={<select className="input w-48" value={status} onChange={(e) => setStatus(e.target.value)}>{statuses.map((s) => <option key={s} value={s}>{s || "All statuses"}</option>)}</select>} />
      <Alert type="success" message={message} />
      <Alert type="error" message={error} />
      {!items ? <LoadingSpinner /> : items.length === 0 ? <div className="panel">No appointments found.</div> : (
        <div className="table-wrap">
          <table className="w-full min-w-[1000px]">
            <thead><tr><th>Reference</th><th>Patient</th><th>Phone</th><th>Doctor</th><th>Date</th><th>Time</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>{items.map((item) => (
              <tr key={item._id}>
                <td>{item.referenceNumber}</td><td>{item.patientName}<br /><span className="text-xs text-slate-500">{item.patientEmail}</span></td><td>{item.patientPhone}</td><td>{item.doctor?.name}</td><td>{formatDate(item.appointmentDate)}</td><td>{formatTime(item.appointmentTime)}</td><td>{item.reason}</td>
                <td><span className={`rounded-full px-3 py-1 text-xs font-bold ${statusClass(item.status)}`}>{statusLabel(item.status)}</span></td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    {item.status === "Rejected" && <button className="btn-secondary px-3 py-2" onClick={() => updateStatus(item._id, "Scheduled")}>Approve</button>}
                    {["Scheduled", "Pending", "Approved"].includes(item.status) && <button className="btn-secondary px-3 py-2" onClick={() => updateStatus(item._id, "Rejected")}>Reject</button>}
                    <button className="btn-danger" onClick={() => remove(item._id)}><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
};

export default AdminAppointments;
