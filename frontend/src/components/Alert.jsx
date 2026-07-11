const Alert = ({ type = "info", message }) => {
  if (!message) return null;
  const styles = {
    info: "border-sky-200 bg-sky-50 text-sky-900",
    success: "border-clinic-200 bg-clinic-50 text-clinic-700",
    error: "border-rose-200 bg-rose-50 text-rose-800"
  };
  return <div data-testid={`alert-${type}`} className={`rounded-2xl border px-4 py-3 text-sm font-medium shadow-sm ${styles[type]}`}>{message}</div>;
};

export default Alert;
