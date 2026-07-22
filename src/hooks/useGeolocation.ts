import { useCallback, useEffect, useState } from "react";

export interface Coordinate {
  lat: number;
  lng: number;
}

export type LocationStatus = "loading" | "ready" | "denied";

// Asks the browser for the user's location. Exposes a retry to ask again.
export function useGeolocation() {
  const [coordinate, setCoordinate] = useState<Coordinate | null>(null);
  const [status, setStatus] = useState<LocationStatus>(() =>
    navigator.geolocation ? "loading" : "denied",
  );

  const request = useCallback(() => {
    if (!navigator.geolocation) {
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinate({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setStatus("ready");
      },
      () => setStatus("denied"),
    );
  }, []);

  useEffect(() => {
    request();
  }, [request]);

  const retry = () => {
    setStatus(navigator.geolocation ? "loading" : "denied");
    request();
  };

  return { coordinate, status, retry };
}
