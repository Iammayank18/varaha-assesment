export interface MarkerData {
  id: number;
  lat: number;
  lng: number;
}

export type Mode = "marker" | "polygon";

// [lng, lat]
export type PolygonPoint = [number, number];
