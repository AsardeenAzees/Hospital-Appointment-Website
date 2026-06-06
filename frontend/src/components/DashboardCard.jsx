const DashboardCard = ({ title, value, tone = "teal", icon: Icon }) => {
  const tones = {
    teal: "bg-hospital-50 text-hospital-700 ring-hospital-100",
    sky: "bg-sky-50 text-sky-700 ring-sky-100",
    amber: "bg-amber-50 text-amber-700 ring-amber-100",
    rose: "bg-rose-50 text-rose-700 ring-rose-100",
    emerald: "bg-clinic-50 text-clinic-700 ring-clinic-100"
  };
  return (
    <div className="group rounded-2xl border border-white/80 bg-white/95 p-5 shadow-lift ring-1 ring-slate-900/5 transition duration-200 hover:-translate-y-1 hover:shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">{value ?? 0}</p>
        </div>
        {Icon && (
          <div className={`rounded-2xl p-3 ring-1 transition duration-200 group-hover:scale-105 ${tones[tone]}`}>
            <Icon size={24} />
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardCard;
