import { useEffect, useState } from "react";
import api from "../api/axios";
import Alert from "../components/Alert";
import AppLayout from "../components/AppLayout";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { formatDoctorAvailability, getError } from "../utils";

const ReceptionistDoctors = () => {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api.get("/receptionist/doctors").then((res) => setItems(res.data)).catch((err) => setError(getError(err))); }, []);

  return (
    <AppLayout>
      <PageHeader title="Registered Doctors" />
      <Alert type="error" message={error} />
      {!items ? <LoadingSpinner /> : items.length === 0 ? <div className="panel">No doctors registered.</div> : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((doctor) => (
            <div className="panel" key={doctor._id}>
              <h2 className="text-lg font-bold text-slate-900">{doctor.name}</h2>
              <p className="font-semibold text-hospital-700">{doctor.specialization}</p>
              <div className="mt-3 space-y-1 text-sm text-slate-600">
                <p>{doctor.email}</p><p>{doctor.phone}</p><p>{doctor.availableDays?.join(", ")}</p><p>{formatDoctorAvailability(doctor)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default ReceptionistDoctors;
