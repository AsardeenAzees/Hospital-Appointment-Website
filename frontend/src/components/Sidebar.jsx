import {
  CalendarCheck,
  History,
  LayoutDashboard,
  LogOut,
  Stethoscope,
  UserRoundCog,
  Users,
  X
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = {
  admin: [
    { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin/doctors", label: "Doctors", icon: Stethoscope },
    { to: "/admin/receptionists", label: "Receptionists", icon: Users },
    { to: "/admin/appointments", label: "Appointments", icon: CalendarCheck }
  ],
  doctor: [
    { to: "/doctor/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/doctor/appointments", label: "Appointments", icon: CalendarCheck },
    { to: "/doctor/history", label: "History", icon: History }
  ],
  receptionist: [
    { to: "/receptionist/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/receptionist/appointments", label: "Appointments", icon: CalendarCheck },
    { to: "/receptionist/doctors", label: "Doctors", icon: Stethoscope }
  ]
};

const Sidebar = ({ open, onClose }) => {
  const { user, logout } = useAuth();
  const roleLinks = links[user?.role] || [];

  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white p-4 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-hospital-600 p-2 text-white">
              <UserRoundCog size={20} />
            </span>
            <div>
              <p className="font-bold text-slate-900">{user?.name}</p>
              <p className="text-xs font-semibold capitalize text-hospital-700">{user?.role}</p>
            </div>
          </div>
          <button className="btn-secondary px-2 lg:hidden" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>
        <nav className="space-y-2">
          {roleLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold ${
                  isActive ? "bg-hospital-50 text-hospital-700" : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <button className="mt-6 w-full btn-secondary" onClick={logout}>
          <LogOut size={16} /> Logout
        </button>
      </aside>
    </>
  );
};

export default Sidebar;
