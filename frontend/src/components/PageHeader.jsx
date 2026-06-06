const PageHeader = ({ title, subtitle, action }) => (
  <div className="mb-6 flex flex-col justify-between gap-4 rounded-3xl bg-white/60 p-5 ring-1 ring-white/80 backdrop-blur sm:flex-row sm:items-end">
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-wide text-hospital-700">AK Hospital</p>
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 md:text-3xl">{title}</h1>
      {subtitle && <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export default PageHeader;
