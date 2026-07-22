import { formatArea } from "../../utils/mapUtils";

interface AreaBadgeProps {
  area: number;
}

const AreaBadge = ({ area }: AreaBadgeProps) => {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 px-4 py-2 rounded-lg shadow-lg ring-1 ring-black/5 bg-white/95 text-center pointer-events-none">
      <div className="text-xs font-medium uppercase tracking-wide text-gray-500">
        Polygon area
      </div>
      <div className="text-lg font-semibold text-gray-900">
        {formatArea(area)}
      </div>
    </div>
  );
};

export default AreaBadge;
