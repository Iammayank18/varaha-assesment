import { useState } from "react";
import Map, { Marker } from "react-map-gl/mapbox";
import type { MapMouseEvent } from "react-map-gl/mapbox";
import { area } from "@turf/turf";
import "mapbox-gl/dist/mapbox-gl.css";
import { useGeolocation } from "../hooks/useGeolocation";
import { useLocalStorage } from "../hooks/useLocalStorage";
import {
  createGeoJson,
  parseGeoJson,
  polygonToGeoJson,
} from "../utils/mapUtils";
import { downloadJson, readJsonFile } from "../utils/fileUtils";
import CurrentLocationMarker from "./map/CurrentLocationMarker";
import LocationDenied from "./map/LocationDenied";
import DrawModeControls from "./map/DrawModeControls";
import DataControls from "./map/DataControls";
import AreaBadge from "./map/AreaBadge";
import MarkerPopup from "./map/MarkerPopup";
import PolygonLayer from "./map/PolygonLayer";
import type { MarkerData, Mode, PolygonPoint } from "../types";
import { Loader2 } from "lucide-react";

interface MapViewProps {
  markers: MarkerData[];
  setMarkers: React.Dispatch<React.SetStateAction<MarkerData[]>>;
}

const MapView = ({ markers, setMarkers }: MapViewProps) => {
  const { coordinate, status, retry } = useGeolocation();
  const [polygons, setPolygons] = useLocalStorage<PolygonPoint[]>(
    "polygons",
    [],
  );
  const [mode, setMode] = useState<Mode>("marker");
  const [selectedMarker, setSelectedMarker] = useState<MarkerData | null>(null);

  const geoJsonData = polygonToGeoJson(polygons);
  const polygonArea = geoJsonData ? area(geoJsonData) : 0;

  const handleClick = (e: MapMouseEvent) => {
    const { lat, lng } = e.lngLat;
    if (mode === "marker") {
      setMarkers((prev) => [...prev, { id: Date.now(), lat, lng }]);
    } else {
      setPolygons((prev) => [...prev, [lng, lat]]);
    }
  };

  const handleClear = () => {
    setMarkers([]);
    setPolygons([]);
  };

  const handleExport = () => {
    downloadJson("map-data.geojson", createGeoJson(markers, polygons));
  };

  const handleImport = async (file: File) => {
    try {
      const parsed = await readJsonFile(file);
      const data = parseGeoJson(parsed);
      setMarkers(data.markers);
      setPolygons(data.polygons);
    } catch {
      window.alert("Invalid GeoJSON file");
    }
  };

  if (status === "loading") {
    return (
      <div className="h-full flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (status === "denied" || !coordinate) {
    return <LocationDenied onRetry={retry} />;
  }

  return (
    <div className="relative w-full h-full">
      <DrawModeControls
        mode={mode}
        onModeChange={setMode}
        onClear={handleClear}
      />
      <DataControls onImport={handleImport} onExport={handleExport} />
      {geoJsonData && <AreaBadge area={polygonArea} />}
      <Map
        mapboxAccessToken={import.meta.env.VITE_MAPBOX_ACCESSTOKEN}
        initialViewState={{
          zoom: 12,
          latitude: coordinate.lat,
          longitude: coordinate.lng,
        }}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/mapbox/streets-v9"
        onClick={handleClick}
      >
        <CurrentLocationMarker coordinate={coordinate} />
        {geoJsonData && <PolygonLayer data={geoJsonData} />}
        {polygons.map((point, index) => (
          <Marker
            key={index}
            latitude={point[1]}
            longitude={point[0]}
            color="blue"
          />
        ))}
        {markers.map((item) => (
          <Marker
            key={item.id}
            latitude={item.lat}
            longitude={item.lng}
            color="red"
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              setSelectedMarker(item);
            }}
          />
        ))}
        {selectedMarker && (
          <MarkerPopup
            marker={selectedMarker}
            onClose={() => setSelectedMarker(null)}
          />
        )}
      </Map>
    </div>
  );
};

export default MapView;
