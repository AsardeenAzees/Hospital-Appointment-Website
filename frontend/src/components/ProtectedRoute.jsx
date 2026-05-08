import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const roleHome = {
  admin: "/admin/dashboard",
  doctor: "/doctor/dashboard",
  receptionist: "/receptionist/dashboard"
};

const ProtectedRoute = ({ role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to={`/${role}/login`} replace />;
  if (user.role !== role) return <Navigate to={roleHome[user.role] || "/"} replace />;
  return <Outlet />;
};

export default ProtectedRoute;
