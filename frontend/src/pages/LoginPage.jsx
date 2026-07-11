import { useState } from "react";
import { LockKeyhole } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { getError, isValidEmail } from "../utils";

const dashboards = {
  admin: "/admin/dashboard",
  doctor: "/doctor/dashboard",
  receptionist: "/receptionist/dashboard"
};

const LoginPage = ({ role, title }) => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user?.role === role) return <Navigate to={dashboards[role]} replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (!isValidEmail(form.email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      await login(role, form);
      navigate(dashboards[role], { replace: true });
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto grid min-h-[calc(100vh-69px)] max-w-5xl items-center px-4 py-10">
        <form data-testid={`${role}-login-form`} onSubmit={submit} className="panel mx-auto w-full max-w-md space-y-5">
          <div className="text-center">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-hospital-600 text-white shadow-sm shadow-hospital-600/20">
              <LockKeyhole size={22} />
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950">{title}</h1>
            <p className="mt-1 text-sm leading-6 text-slate-600">Use your registered AK Hospital staff account.</p>
          </div>
          <Alert type="error" message={error} />
          <div>
            <label className="label">Email</label>
            <input data-testid="login-email" className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label">Password</label>
            <input data-testid="login-password" className="input" type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          <button data-testid="login-submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
      </main>
    </div>
  );
};

export default LoginPage;
