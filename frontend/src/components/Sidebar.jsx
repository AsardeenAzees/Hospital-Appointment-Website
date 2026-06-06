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
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-hospital-100 bg-white/95 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur-xl transition-transform duration-300 lg:sticky lg:top-[69px] lg:h-[calc(100vh-69px)] lg:translate-x-0 lg:shadow-none ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between rounded-2xl bg-gradient-to-br from-hospital-50 to-white p-3 ring-1 ring-hospital-100">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-hospital-600 p-2 text-white shadow-sm shadow-hospital-600/20">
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
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition duration-200 ${
                  isActive
                    ? "bg-hospital-600 text-white shadow-sm shadow-hospital-600/20"
                    : "text-slate-600 hover:bg-hospital-50 hover:text-hospital-700"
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
