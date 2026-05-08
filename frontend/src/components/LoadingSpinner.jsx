const LoadingSpinner = ({ label = "Loading..." }) => (
  <div className="flex min-h-40 items-center justify-center text-sm font-semibold text-hospital-700">
    <span className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-hospital-100 border-t-hospital-600" />
    {label}
  </div>
);

export default LoadingSpinner;
