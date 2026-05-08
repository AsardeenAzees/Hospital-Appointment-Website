import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import AddDoctor from "./pages/AddDoctor";
import AddReceptionist from "./pages/AddReceptionist";
import AdminAppointments from "./pages/AdminAppointments";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import AppointmentStatus from "./pages/AppointmentStatus";
import BookAppointment from "./pages/BookAppointment";
import DoctorAppointments from "./pages/DoctorAppointments";
import DoctorAppointmentHistory from "./pages/DoctorAppointmentHistory";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorLogin from "./pages/DoctorLogin";
import EditDoctor from "./pages/EditDoctor";
import EditReceptionist from "./pages/EditReceptionist";
import Home from "./pages/Home";
import ManageDoctors from "./pages/ManageDoctors";
import ManageReceptionists from "./pages/ManageReceptionists";
import NotFound from "./pages/NotFound";
import ReceptionistAppointments from "./pages/ReceptionistAppointments";
import ReceptionistDashboard from "./pages/ReceptionistDashboard";
import ReceptionistDoctors from "./pages/ReceptionistDoctors";
import ReceptionistLogin from "./pages/ReceptionistLogin";

const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/book-appointment" element={<BookAppointment />} />
    <Route path="/appointment-status" element={<AppointmentStatus />} />
    <Route path="/admin/login" element={<AdminLogin />} />
    <Route path="/doctor/login" element={<DoctorLogin />} />
    <Route path="/receptionist/login" element={<ReceptionistLogin />} />

    <Route element={<ProtectedRoute role="admin" />}>
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/doctors" element={<ManageDoctors />} />
      <Route path="/admin/doctors/add" element={<AddDoctor />} />
      <Route path="/admin/doctors/:id/edit" element={<EditDoctor />} />
      <Route path="/admin/receptionists" element={<ManageReceptionists />} />
      <Route path="/admin/receptionists/add" element={<AddReceptionist />} />
      <Route path="/admin/receptionists/:id/edit" element={<EditReceptionist />} />
      <Route path="/admin/appointments" element={<AdminAppointments />} />
    </Route>

    <Route element={<ProtectedRoute role="doctor" />}>
      <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
      <Route path="/doctor/appointments" element={<DoctorAppointments />} />
      <Route path="/doctor/history" element={<DoctorAppointmentHistory />} />
    </Route>

    <Route element={<ProtectedRoute role="receptionist" />}>
      <Route path="/receptionist/dashboard" element={<ReceptionistDashboard />} />
      <Route path="/receptionist/appointments" element={<ReceptionistAppointments />} />
      <Route path="/receptionist/doctors" element={<ReceptionistDoctors />} />
    </Route>

    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default App;
