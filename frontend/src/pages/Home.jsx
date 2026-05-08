import { CalendarDays, ClipboardList, LockKeyhole, UserRound, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const Home = () => (
  <div className="min-h-screen bg-gradient-to-br from-white via-hospital-50 to-sky-50">
    <Navbar />
    <main className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-6 lg:py-16">
      <section>
        <p className="mb-3 text-sm font-bold uppercase tracking-wide text-hospital-700">ABC Hospital</p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-slate-950 md:text-6xl">
          ABC Hospital Virtual Appointment System
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Book hospital appointments online, check appointment progress, and help staff manage doctor schedules with a
          secure role-based system.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Link className="btn-primary" to="/book-appointment">
            <CalendarDays size={18} /> Book Appointment
          </Link>
          <Link className="btn-secondary" to="/appointment-status">
            <ClipboardList size={18} /> Patient Appointment Status
          </Link>
          <Link className="btn-secondary" to="/admin/login">
            <LockKeyhole size={18} /> Admin Login
          </Link>
          <Link className="btn-secondary" to="/doctor/login">
            <UserRound size={18} /> Doctor Login
          </Link>
          <Link className="btn-secondary sm:col-span-2" to="/receptionist/login">
            <UsersRound size={18} /> Receptionist Login
          </Link>
        </div>
      </section>
      <section className="rounded-2xl border border-white bg-white/80 p-5 shadow-soft">
        <div className="rounded-xl bg-hospital-600 p-6 text-white">
          <p className="text-sm font-semibold text-hospital-100">Today at ABC Hospital</p>
          <h2 className="mt-2 text-2xl font-bold">Fast virtual appointment handling</h2>
          <div className="mt-6 grid gap-3">
            {["Patient online booking", "Doctor appointment dashboard", "Reception search and filters", "Admin CRUD and approvals"].map(
              (item) => (
                <div key={item} className="rounded-lg bg-white/15 px-4 py-3 text-sm font-semibold">
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </main>
  </div>
);

export default Home;
