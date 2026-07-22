import { useRef } from "react";

interface DataControlsProps {
  onImport: (file: File) => void;
  onExport: () => void;
}

const buttonClass =
  "px-3 py-1.5 rounded-md shadow bg-white text-sm font-medium text-gray-700 hover:bg-gray-100";

const DataControls = ({ onImport, onExport }: DataControlsProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImport(file);
    }
    e.target.value = "";
  };

  return (
    <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className={buttonClass}
      >
        Import
      </button>
      <button type="button" onClick={onExport} className={buttonClass}>
        Export
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".geojson,.json,application/geo+json,application/json"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
};

export default DataControls;
