import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/axios";
import Alert from "../components/Alert";
import AppLayout from "../components/AppLayout";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { formatDate, formatTime, getError, statusClass, statusLabel } from "../utils";

const DoctorAppointments = () => {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const load = () =>
    api
      .get("/doctor/appointments")
      .then((res) =>
        setItems(res.data.filter((appointment) => !["Rejected", "Completed"].includes(appointment.status)))
      )
      .catch((err) => setError(getError(err)));
  useEffect(() => {
    load();
  }, []);

  const complete = async (id) => {
    await api.put(`/doctor/appointments/${id}/complete`);
    load();
  };

  return (
    <AppLayout>
      <PageHeader title="My Appointments" />
      <Alert type="error" message={error} />
      {!items ? <LoadingSpinner /> : items.length === 0 ? <div className="panel">No appointments assigned.</div> : (
        <div className="grid gap-4">
          {items.map((item) => (
            <div key={item._id} className="panel">
              <div className="flex flex-col justify-between gap-3 md:flex-row">
                <div>
                  <p className="text-xs font-bold text-slate-500">{item.referenceNumber}</p>
                  <h2 className="text-xl font-bold text-slate-900">{item.patientName}</h2>
                  <p className="text-sm text-slate-600">{item.patientEmail} | {item.patientPhone}</p>
                </div>
                <span className={`h-fit rounded-full px-3 py-1 text-xs font-bold ${statusClass(item.status)}`}>{statusLabel(item.status)}</span>
              </div>
              <div className="mt-4 grid gap-2 text-sm text-slate-600 md:grid-cols-3">
                <p><b>Date:</b> {formatDate(item.appointmentDate)}</p><p><b>Time:</b> {formatTime(item.appointmentTime)}</p><p><b>Reason:</b> {item.reason}</p>
              </div>
              {item.status !== "Completed" && <button className="btn-primary mt-4" onClick={() => complete(item._id)}><CheckCircle2 size={16} /> Mark Completed</button>}
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default DoctorAppointments;
