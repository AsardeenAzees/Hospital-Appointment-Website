import { CalendarCheck, CheckCircle2, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/axios";
import AppLayout from "../components/AppLayout";
import DashboardCard from "../components/DashboardCard";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";

const DoctorDashboard = () => {
  const [data, setData] = useState(null);
  useEffect(() => {
    api.get("/doctor/dashboard").then((res) => setData(res.data));
  }, []);
  return (
    <AppLayout>
      <PageHeader title="Doctor Dashboard" subtitle="Appointments assigned to your doctor account." />
      {!data ? <LoadingSpinner /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <DashboardCard title="Active" value={data.total} icon={CalendarCheck} />
          <DashboardCard title="Scheduled" value={data.pending} icon={Clock} tone="emerald" />
          <DashboardCard title="Completed" value={data.completed} icon={CheckCircle2} tone="sky" />
        </div>
      )}
    </AppLayout>
  );
};

export default DoctorDashboard;
