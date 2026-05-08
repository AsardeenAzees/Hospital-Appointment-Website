import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const NotFound = () => (
  <div className="min-h-screen bg-slate-50">
    <Navbar />
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-4xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">The page you requested does not exist.</p>
      <Link className="btn-primary mt-6" to="/">
        Go Home
      </Link>
    </main>
  </div>
);

export default NotFound;
