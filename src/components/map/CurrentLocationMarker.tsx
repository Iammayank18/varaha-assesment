import { Marker } from "react-map-gl/mapbox";
import type { Coordinate } from "../../hooks/useGeolocation";

interface CurrentLocationMarkerProps {
  coordinate: Coordinate;
}

const CurrentLocationMarker = ({ coordinate }: CurrentLocationMarkerProps) => {
  return (
    <Marker latitude={coordinate.lat} longitude={coordinate.lng}>
      <div className="relative w-4 h-4">
        <div className="absolute inset-0 rounded-full bg-blue-500 animate-ping" />
        <div className="absolute inset-0 rounded-full bg-blue-600 border-2 border-white" />
      </div>
    </Marker>
  );
};

export default CurrentLocationMarker;
