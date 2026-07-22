import { Popup } from "react-map-gl/mapbox";
import type { MarkerData } from "../../types";

interface MarkerPopupProps {
  marker: MarkerData;
  onClose: () => void;
}

const MarkerPopup = ({ marker, onClose }: MarkerPopupProps) => {
  return (
    <Popup
      latitude={marker.lat}
      longitude={marker.lng}
      anchor="bottom"
      offset={24}
      onClose={onClose}
      closeOnClick={false}
    >
      <div className="font-mono text-xs text-gray-700">
        <div className="mb-1 font-sans font-semibold text-gray-900">Marker</div>
        <div>lat: {marker.lat.toFixed(5)}</div>
        <div>lng: {marker.lng.toFixed(5)}</div>
      </div>
    </Popup>
  );
};

export default MarkerPopup;
