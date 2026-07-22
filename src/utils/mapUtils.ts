import type { Feature, FeatureCollection } from "geojson";
import type { MarkerData, PolygonPoint } from "../types";

// Turns polygon points into GeoJSON, or null if there aren't enough for a polygon.
export const polygonToGeoJson = (
  polygon: PolygonPoint[],
): FeatureCollection | null => {
  if (polygon.length < 3) {
    return null;
  }
  return {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: {},
        geometry: {
          type: "Polygon",
          coordinates: [[...polygon, polygon[0]]],
        },
      },
    ],
  };
};

// Formats an area in square meters.
export const formatArea = (squareMeters: number): string => {
  return `${squareMeters.toFixed(2)} m²`;
};

// Builds a GeoJSON FeatureCollection: markers as points plus the polygon.
export const createGeoJson = (
  markers: MarkerData[],
  polygon: PolygonPoint[],
): FeatureCollection => {
  const pointFeatures: Feature[] = markers.map((item) => ({
    type: "Feature",
    properties: { id: item.id },
    geometry: {
      type: "Point",
      coordinates: [item.lng, item.lat],
    },
  }));

  const polygonFeatures: Feature[] =
    polygon.length >= 3
      ? [
          {
            type: "Feature",
            properties: {},
            geometry: {
              type: "Polygon",
              coordinates: [[...polygon, polygon[0]]],
            },
          },
        ]
      : [];

  return {
    type: "FeatureCollection",
    features: [...pointFeatures, ...polygonFeatures],
  };
};

export interface MapData {
  markers: MarkerData[];
  polygons: PolygonPoint[];
}

// Reads a GeoJSON FeatureCollection back into markers and polygon points.
// Throws if the input isn't a FeatureCollection.
export const parseGeoJson = (input: unknown): MapData => {
  const collection = input as FeatureCollection;
  if (
    collection?.type !== "FeatureCollection" ||
    !Array.isArray(collection.features)
  ) {
    throw new Error("Not a GeoJSON FeatureCollection");
  }

  const markers: MarkerData[] = [];
  let polygons: PolygonPoint[] = [];

  collection.features.forEach((feature, index) => {
    const geometry = feature?.geometry;
    if (!geometry) {
      return;
    }

    if (geometry.type === "Point") {
      const [lng, lat] = geometry.coordinates;
      markers.push({
        id: Date.now() + index,
        lat,
        lng,
      });
    } else if (geometry.type === "Polygon") {
      polygons = geometry.coordinates[0].slice(
        0,
        -1,
      ) as unknown as PolygonPoint[];
    }
  });

  return { markers, polygons };
};
