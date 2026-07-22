import type { Mode } from "../../types";

interface DrawModeControlsProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
  onClear: () => void;
}

const MODES: Mode[] = ["marker", "polygon"];

const DrawModeControls = ({
  mode,
  onModeChange,
  onClear,
}: DrawModeControlsProps) => {
  return (
    <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
      {MODES.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onModeChange(item)}
          className={`px-3 py-1.5 rounded-md shadow text-sm font-medium capitalize ${
            mode === item
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          {item}
        </button>
      ))}
      <button
        type="button"
        onClick={onClear}
        className="px-3 py-1.5 rounded-md shadow bg-white text-sm font-medium text-red-600 hover:bg-red-50"
      >
        Clear
      </button>
    </div>
  );
};

export default DrawModeControls;
