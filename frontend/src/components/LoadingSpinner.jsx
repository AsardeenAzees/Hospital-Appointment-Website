const LoadingSpinner = ({ label = "Loading..." }) => (
  <div className="flex min-h-40 items-center justify-center">
    <div className="inline-flex items-center gap-3 rounded-full border border-hospital-100 bg-white/90 px-4 py-2 text-sm font-semibold text-hospital-700 shadow-sm">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-hospital-100 border-t-hospital-600" />
      {label}
    </div>
  </div>
);

export default LoadingSpinner;
