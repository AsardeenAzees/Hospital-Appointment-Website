import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const NotFound = () => (
  <div className="min-h-screen bg-slate-50">
    <Navbar />
    <main className="mx-auto grid min-h-[calc(100vh-69px)] max-w-2xl place-items-center px-4 py-16 text-center">
      <section className="panel">
        <p className="text-sm font-bold uppercase tracking-wide text-hospital-700">404</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-950">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you requested does not exist.</p>
      <Link className="btn-primary mt-6" to="/">
        Go Home
      </Link>
      </section>
    </main>
  </div>
);

export default NotFound;
