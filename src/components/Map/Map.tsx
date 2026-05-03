import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GoogleMap, MarkerF, useJsApiLoader } from "@react-google-maps/api";

import { useUserLocation } from "../../hooks/useUserLocation";

import { TMapProps } from "./types";
import "./Map.scss";

type TLatLngLiteral = google.maps.LatLngLiteral;
type TMapOptions = google.maps.MapOptions;
type TMap = google.maps.Map;

export const Map = (props: TMapProps) => {
  const [chosenLocation, setChosenLocation] = useState<TLatLngLiteral | null>(
    null
  );
  const [initialLocation, setInitialLocation] = useState<TLatLngLiteral>({
    lat: -14.5,
    lng: -45.5,
  });
  const [permissions, setPermissions] = useState<"granted" | "denied">(
    "granted"
  );

  const mapRef = useRef<TMap | null>(null);
  const userLocation = useUserLocation();
  const geoLocationPermission = navigator.permissions.query({
    name: "geolocation",
  });

  const { isLoaded } = useJsApiLoader({
    id: "requester-map",
    googleMapsApiKey: `${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}`,
    libraries: ["geometry"],
  });

  const options: TMapOptions = useMemo(
    () => ({
      styles: [
        {
          featureType: "poi",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
        {
          featureType: "transit",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
      ],
      mapTypeControl: true,
    }),
    []
  );

  const onMarkerDragEnd = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (e.latLng) {
        const latLng = {
          lat: e.latLng.lat(),
          lng: e.latLng.lng(),
        };

        setChosenLocation(latLng);

        props.dragEnd(latLng);
      }
    },
    [initialLocation]
  );

  const onLoad = useCallback(
    (map: TMap | null) => {
      if (map) {
        mapRef.current = map;
      }
    },
    [initialLocation]
  );

  useEffect(() => {
    if (chosenLocation) {
      setInitialLocation(chosenLocation);
    } else if (userLocation) {
      setInitialLocation(userLocation);
    }
  }, [userLocation]);

  useEffect(() => {
    setChosenLocation(props.location);

    if(props.location) {
      mapRef?.current?.setCenter({
        lat: props.location.lat,
        lng: props.location.lng,
      });
    }
    
  }, [props.location]);

  useEffect(() => {
    const getCurrentPermission = async () => {
      if ((await geoLocationPermission).state === "granted") {
        setPermissions("granted");
      } else {
        setPermissions("denied");
      }
    };
    getCurrentPermission();
  }, [geoLocationPermission]);

  return (
    isLoaded &&
    permissions === "granted" && (
      <GoogleMap
        mapContainerClassName="map-container"
        center={initialLocation}
        options={options}
        onLoad={onLoad}
        zoom={13}
      >
        {chosenLocation !== null && (
          <MarkerF
            animation={window.google.maps.Animation.DROP}
            position={{
              lat: chosenLocation.lat,
              lng: chosenLocation.lng,
            }}
            draggable={true}
            onDragEnd={onMarkerDragEnd}
          />
        )}
      </GoogleMap>
    )
  );
};
