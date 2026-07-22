import { Source, Layer } from "react-map-gl/mapbox";
import type { FeatureCollection } from "geojson";

interface PolygonLayerProps {
  data: FeatureCollection;
}

const PolygonLayer = ({ data }: PolygonLayerProps) => {
  return (
    <Source id="Polygon" type="geojson" data={data}>
      <Layer
        id="polygon-fill"
        type="fill"
        paint={{ "fill-color": "blue", "fill-opacity": 0.4 }}
      />
      <Layer id="polygon-line" type="line" paint={{ "line-color": "blue" }} />
    </Source>
  );
};

export default PolygonLayer;
