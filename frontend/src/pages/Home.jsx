import { CalendarDays, CheckCircle2, ClipboardList, LockKeyhole, ShieldCheck, Stethoscope, UserRound, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const Home = () => (
  <div className="min-h-screen bg-gradient-to-br from-white via-hospital-50 to-sky-50">
    <Navbar />
    <main className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-8 lg:min-h-[calc(100vh-69px)] lg:grid-cols-[1.05fr_0.95fr] lg:px-6 lg:py-12">
      <section className="py-6">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-hospital-100 bg-white/80 px-3 py-1.5 text-sm font-bold text-hospital-700 shadow-sm">
          <ShieldCheck size={16} /> Secure role-based care access
        </div>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-6xl">
          AK Hospital Virtual Appointment System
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
        <div className="mt-8 grid gap-3 text-sm font-semibold text-slate-600 sm:grid-cols-3">
          {["Online booking", "Protected dashboards", "Live appointment status"].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className="text-clinic-600" size={18} /> {item}
            </div>
          ))}
        </div>
      </section>
      <section className="relative">
        <div className="panel overflow-hidden p-0">
          <div className="bg-hospital-600 px-6 py-7 text-white">
            <div className="flex items-center gap-3">
              <span className="rounded-2xl bg-white/15 p-3"><Stethoscope size={24} /></span>
              <div>
                <p className="text-sm font-semibold text-hospital-100">Today at AK Hospital</p>
                <h2 className="text-2xl font-bold">Fast virtual appointment handling</h2>
              </div>
            </div>
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            {[
              ["Patients", "Book and track appointments with a reference number."],
              ["Doctors", "View assigned appointments and complete visits."],
              ["Reception", "Search patients, doctors, and appointment queues."],
              ["Admins", "Manage staff, doctors, and appointment status."]
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                <p className="font-bold text-slate-950">{title}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  </div>
);

export default Home;
