import type { MarkerData } from "../types";

interface SidebarProps {
  markers: MarkerData[];
}

const Sidebar = ({ markers }: SidebarProps) => {
  return (
    <aside className="flex flex-col shrink-0 w-full md:w-72 max-h-[38vh] md:max-h-none md:h-full overflow-y-auto bg-white border-t md:border-t-0 md:border-r border-gray-200">
      <header className="sticky top-0 flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
        <h1 className="text-base font-semibold text-gray-900">Markers</h1>
        <span className="text-xs font-medium text-red-700 bg-red-100 px-2 py-0.5 rounded-full">
          {markers.length}
        </span>
      </header>

      {markers.length === 0 ? (
        <p className="px-4 py-6 text-sm text-gray-500">
          Click the map to add markers.
        </p>
      ) : (
        <ul className="flex flex-col gap-2 p-4">
          {markers.map((marker, index) => (
            <li
              key={marker.id}
              className="p-2 rounded-md border border-gray-200 font-mono text-sm text-gray-700"
            >
              <div className="mb-1 text-xs font-semibold text-gray-400">
                #{index + 1}
              </div>
              <div>lat: {marker.lat.toFixed(5)}</div>
              <div>lng: {marker.lng.toFixed(5)}</div>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
};

export default Sidebar;
