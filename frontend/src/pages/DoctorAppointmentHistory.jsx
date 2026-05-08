import { useEffect, useState } from "react";
import api from "../api/axios";
import Alert from "../components/Alert";
import AppLayout from "../components/AppLayout";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { formatDate, formatTime, getError, statusClass, statusLabel } from "../utils";

const DoctorAppointmentHistory = () => {
  const [items, setItems] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      api
        .get("/doctor/appointments/history", { params: { search: search.trim() || undefined } })
        .then((res) => setItems(res.data.filter((appointment) => appointment.status !== "Rejected")))
        .catch((err) => setError(getError(err)));
    }, 250);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <AppLayout>
      <PageHeader title="Appointment History" subtitle="Past and completed appointment records assigned to you." />
      <div className="panel mb-5">
        <label className="label">Search history</label>
        <input
          className="input"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by patient, phone, reference, reason, or YYYY-MM-DD"
        />
      </div>
      <Alert type="error" message={error} />
      {!items ? (
        <LoadingSpinner />
      ) : items.length === 0 ? (
        <div className="panel">No appointment history found.</div>
      ) : (
        <div className="table-wrap">
          <table className="w-full min-w-[950px]">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Patient</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Date</th>
                <th>Time</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id}>
                  <td>{item.referenceNumber}</td>
                  <td>{item.patientName}</td>
                  <td>{item.patientEmail}</td>
                  <td>{item.patientPhone}</td>
                  <td>{formatDate(item.appointmentDate)}</td>
                  <td>{formatTime(item.appointmentTime)}</td>
                  <td>{item.reason}</td>
                  <td>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusClass(item.status)}`}>
                      {statusLabel(item.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
};

export default DoctorAppointmentHistory;
