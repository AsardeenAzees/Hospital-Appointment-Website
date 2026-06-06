export const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "";

export const getError = (error) =>
  error?.response?.data?.errors?.[0]?.msg || error?.response?.data?.message || error.message || "Something went wrong";

export const statusClass = (status) => {
  const map = {
    Scheduled: "bg-clinic-50 text-clinic-700 ring-1 ring-clinic-100",
    Pending: "bg-clinic-50 text-clinic-700 ring-1 ring-clinic-100",
    Approved: "bg-clinic-50 text-clinic-700 ring-1 ring-clinic-100",
    Rejected: "bg-rose-50 text-rose-700 ring-1 ring-rose-100",
    Completed: "bg-sky-50 text-sky-700 ring-1 ring-sky-100"
  };
  return map[status] || "bg-slate-100 text-slate-700 ring-1 ring-slate-200";
};

export const statusLabel = (status) => {
  if (status === "Pending" || status === "Approved") return "Scheduled";
  return status || "Scheduled";
};

export const todayInput = () => new Date().toISOString().split("T")[0];

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const isValidPhone = (value) => /^[0-9+\-\s]{7,15}$/.test(value);

export const formatTime = (value) => {
  if (!value) return "Not set";
  const match = String(value).trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return value;

  let hours = Number(match[1]);
  const minutes = match[2];
  const existingPeriod = match[3]?.toUpperCase();

  if (existingPeriod) {
    return `${String(hours).padStart(2, "0")}:${minutes} ${existingPeriod}`;
  }

  const period = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${String(hours).padStart(2, "0")}:${minutes} ${period}`;
};

export const formatTimeRange = (start, end, fallback = "") => {
  if (start && end) return `${formatTime(start)} - ${formatTime(end)}`;
  if (!fallback) return "Not set";
  const parts = fallback.split(/\s*-\s*/);
  if (parts.length === 2) return `${formatTime(parts[0])} - ${formatTime(parts[1])}`;
  return fallback;
};

export const formatDoctorAvailability = (doctor) => {
  return formatTimeRange(doctor?.availableStartTime, doctor?.availableEndTime, doctor?.availableTime);
};

export const parseLegacyAvailableTime = (value = "") => {
  const matches = value.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/gi);
  if (!matches || matches.length < 2) return {};

  const toTimeInput = (timeText) => {
    const match = timeText.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
    if (!match) return "";
    let hours = Number(match[1]);
    const minutes = match[2];
    const period = match[3]?.toUpperCase();
    if (period === "PM" && hours < 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;
    return `${String(hours).padStart(2, "0")}:${minutes}`;
  };

  return {
    availableStartTime: toTimeInput(matches[0]),
    availableEndTime: toTimeInput(matches[1])
  };
};
