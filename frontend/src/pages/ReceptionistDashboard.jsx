import { CalendarCheck, Clock, Stethoscope } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/axios";
import AppLayout from "../components/AppLayout";
import DashboardCard from "../components/DashboardCard";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";

const ReceptionistDashboard = () => {
  const [data, setData] = useState(null);
  useEffect(() => { api.get("/receptionist/dashboard").then((res) => setData(res.data)); }, []);
  return (
    <AppLayout>
      <PageHeader title="Receptionist Dashboard" subtitle="Appointment queue and doctor availability summary." />
      {!data ? <LoadingSpinner /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <DashboardCard title="Appointments" value={data.totalAppointments} icon={CalendarCheck} />
          <DashboardCard title="Scheduled" value={data.scheduledAppointments ?? data.pendingAppointments} icon={Clock} tone="emerald" />
          <DashboardCard title="Completed" value={data.completedAppointments ?? data.approvedAppointments} icon={CalendarCheck} tone="sky" />
          <DashboardCard title="Doctors" value={data.totalDoctors} icon={Stethoscope} tone="sky" />
        </div>
      )}
    </AppLayout>
  );
};

export default ReceptionistDashboard;
