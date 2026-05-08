import { Edit, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Alert from "../components/Alert";
import AppLayout from "../components/AppLayout";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { formatDoctorAvailability, getError } from "../utils";

const ManageDoctors = () => {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const load = () => api.get("/admin/doctors").then((res) => setItems(res.data)).catch((err) => setError(getError(err)));
  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!confirm("Delete this doctor and related appointments?")) return;
    await api.delete(`/admin/doctors/${id}`);
    load();
  };

  return (
    <AppLayout>
      <PageHeader title="Manage Doctors" action={<Link className="btn-primary" to="/admin/doctors/add"><Plus size={16} /> Add Doctor</Link>} />
      <Alert type="error" message={error} />
      {!items ? <LoadingSpinner /> : items.length === 0 ? <div className="panel">No doctors found.</div> : (
        <div className="table-wrap">
          <table className="w-full min-w-[800px]">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Specialization</th><th>Days</th><th>Time</th><th>Actions</th></tr></thead>
            <tbody>{items.map((doctor) => (
              <tr key={doctor._id}>
                <td>{doctor.name}</td><td>{doctor.email}</td><td>{doctor.phone}</td><td>{doctor.specialization}</td>
                <td>{doctor.availableDays?.join(", ")}</td><td>{formatDoctorAvailability(doctor)}</td>
                <td><div className="flex gap-2"><Link className="btn-secondary px-3 py-2" to={`/admin/doctors/${doctor._id}/edit`}><Edit size={15} /></Link><button className="btn-danger" onClick={() => remove(doctor._id)}><Trash2 size={15} /></button></div></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
};

export default ManageDoctors;
