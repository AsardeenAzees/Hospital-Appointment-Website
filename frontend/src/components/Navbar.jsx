import { CalendarDays, Home, LogOut, Menu, Stethoscope } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ onMenu }) => {
  const { user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-30 border-b border-hospital-100/80 bg-white/85 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        <Link to="/" className="group flex items-center gap-3 rounded-xl focus:outline-none">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-hospital-600 text-white shadow-sm shadow-hospital-600/25 transition duration-200 group-hover:-translate-y-0.5">
            <Stethoscope size={22} />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-bold text-slate-950">AK Hospital</span>
            <span className="block text-xs font-semibold text-hospital-700">Virtual Appointments</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className="btn-secondary px-3">
            <Home size={16} /> Home
          </NavLink>
          <NavLink to="/book-appointment" className="btn-primary px-3">
            <CalendarDays size={16} /> Book Appointment
          </NavLink>
          {user && (
            <button className="btn-secondary px-3" onClick={logout}>
              <LogOut size={16} /> Logout
            </button>
          )}
        </nav>
        <button className="btn-secondary md:hidden" onClick={onMenu} aria-label="Open menu">
          <Menu size={18} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
