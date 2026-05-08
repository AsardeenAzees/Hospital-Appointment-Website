const PageHeader = ({ title, subtitle, action }) => (
  <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
    <div>
      <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">{title}</h1>
      {subtitle && <p className="mt-1 max-w-2xl text-sm text-slate-600">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export default PageHeader;
