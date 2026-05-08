export const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "";

export const getError = (error) =>
  error?.response?.data?.errors?.[0]?.msg || error?.response?.data?.message || error.message || "Something went wrong";

export const statusClass = (status) => {
  const map = {
    Pending: "bg-amber-50 text-amber-700",
    Approved: "bg-emerald-50 text-emerald-700",
    Rejected: "bg-rose-50 text-rose-700",
    Completed: "bg-sky-50 text-sky-700"
  };
  return map[status] || "bg-slate-100 text-slate-700";
};

export const todayInput = () => new Date().toISOString().split("T")[0];
