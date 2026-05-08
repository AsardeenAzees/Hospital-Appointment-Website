import { CalendarCheck, CheckCircle2, Clock, Stethoscope, Users } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/axios";
import AppLayout from "../components/AppLayout";
import DashboardCard from "../components/DashboardCard";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  useEffect(() => { api.get("/admin/dashboard").then((res) => setData(res.data)); }, []);
  return (
    <AppLayout>
      <PageHeader title="Admin Dashboard" subtitle="Overview of hospital appointment activity." />
      {!data ? <LoadingSpinner /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <DashboardCard title="Total doctors" value={data.totalDoctors} icon={Stethoscope} />
          <DashboardCard title="Receptionists" value={data.totalReceptionists} icon={Users} tone="sky" />
          <DashboardCard title="Appointments" value={data.totalAppointments} icon={CalendarCheck} tone="teal" />
          <DashboardCard title="Scheduled" value={data.scheduledAppointments ?? data.pendingAppointments} icon={Clock} tone="emerald" />
          <DashboardCard title="Completed" value={data.completedAppointments ?? data.approvedAppointments} icon={CheckCircle2} tone="sky" />
        </div>
      )}
    </AppLayout>
  );
};

export default AdminDashboard;
