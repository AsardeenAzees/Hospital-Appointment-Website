import { CalendarCheck, CheckCircle2, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/axios";
import AppLayout from "../components/AppLayout";
import DashboardCard from "../components/DashboardCard";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";

const DoctorDashboard = () => {
  const [data, setData] = useState(null);
  useEffect(() => { api.get("/doctor/dashboard").then((res) => setData(res.data)); }, []);
  return (
    <AppLayout>
      <PageHeader title="Doctor Dashboard" subtitle="Appointments assigned to your doctor account." />
      {!data ? <LoadingSpinner /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <DashboardCard title="Total" value={data.total} icon={CalendarCheck} />
          <DashboardCard title="Pending" value={data.pending} icon={Clock} tone="amber" />
          <DashboardCard title="Approved" value={data.approved} icon={CheckCircle2} tone="emerald" />
          <DashboardCard title="Completed" value={data.completed} icon={CheckCircle2} tone="sky" />
        </div>
      )}
    </AppLayout>
  );
};

export default DoctorDashboard;
