import { Edit, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Alert from "../components/Alert";
import AppLayout from "../components/AppLayout";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { getError } from "../utils";

const ManageReceptionists = () => {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const load = () => api.get("/admin/receptionists").then((res) => setItems(res.data)).catch((err) => setError(getError(err)));
  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!confirm("Delete this receptionist?")) return;
    await api.delete(`/admin/receptionists/${id}`);
    load();
  };

  return (
    <AppLayout>
      <PageHeader title="Manage Receptionists" action={<Link className="btn-primary" to="/admin/receptionists/add"><Plus size={16} /> Add Receptionist</Link>} />
      <Alert type="error" message={error} />
      {!items ? <LoadingSpinner /> : items.length === 0 ? <div className="panel">No receptionists found.</div> : (
        <div className="table-wrap">
          <table className="w-full min-w-[650px]">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th></tr></thead>
            <tbody>{items.map((item) => (
              <tr key={item._id}>
                <td>{item.name}</td><td>{item.email}</td><td>{item.phone}</td>
                <td><div className="flex gap-2"><Link className="btn-secondary px-3 py-2" to={`/admin/receptionists/${item._id}/edit`}><Edit size={15} /></Link><button className="btn-danger" onClick={() => remove(item._id)}><Trash2 size={15} /></button></div></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
};

export default ManageReceptionists;
