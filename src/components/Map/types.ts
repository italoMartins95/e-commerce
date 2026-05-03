type TLatLngLiteral = google.maps.LatLngLiteral;

export type TMapProps = {
    location: TLatLngLiteral | null;
    dragEnd: (coords: TLatLngLiteral) => void
}