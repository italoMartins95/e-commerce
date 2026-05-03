import { useState, useEffect } from "react";

type TLatLngLiteral = google.maps.LatLngLiteral;

export const useUserLocation = () => {
  const [userLocation, setUserLocation] = useState<TLatLngLiteral | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        onUserLocationSuccess,
        onUserLocationError,
        { enableHighAccuracy: true }
      );
    }
  }, []);

  const onUserLocationSuccess = (position: GeolocationPosition) => {
    const { latitude, longitude } = position.coords;
    setUserLocation({
      lat: latitude,
      lng: longitude,
    });
  };

  const onUserLocationError = (error: GeolocationPositionError) => {
    console.log("Error retrieving user location", error);
    console.error(error.message);
  };

  return userLocation;
};
