interface LocationDeniedProps {
  onRetry: () => void;
}

const LocationDenied = ({ onRetry }: LocationDeniedProps) => {
  return (
    <div className="h-full flex flex-col gap-3 justify-center items-center px-6 text-center">
      <p className="font-medium text-gray-900">Location access denied</p>
      <p className="text-sm text-gray-500">
        Allow location for this site in your browser, then try again.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="px-4 py-1.5 rounded-md bg-blue-600 text-sm font-medium text-white hover:bg-blue-700"
      >
        Retry
      </button>
    </div>
  );
};

export default LocationDenied;
