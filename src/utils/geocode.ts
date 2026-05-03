type TLatLngLiteral = google.maps.LatLngLiteral;
type TFullAddress = {
    country: string;
    state: string;
    city: string;
    street: string;
    zip: string;
    lat: number;
    lng: number;
};

export const fetchAddressReverseGeocode = async (
    coordinates: TLatLngLiteral
  ): Promise<TFullAddress> => {
    return new Promise((resolve, reject) => {
      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ location: coordinates }, (results, status) => {
        if (status === "OK" && results && results.length > 0) {
          resolve({
            country: results[0].address_components.find(
              component => component.types.includes("country")
            )?.long_name || "",
            state: results[0].address_components.find(
              component => component.types.includes("administrative_area_level_1")
            )?.long_name || "",
            city: results[0].address_components.find(
              component => component.types.includes("administrative_area_level_2")
            )?.long_name || "",
            street: results[0].formatted_address,
            zip: results[0].address_components.find(
              component => component.types.includes("postal_code")
            )?.long_name || "",
            lat: results[0].geometry.location.lat(),
            lng: results[0].geometry.location.lng()
          });
        } else {
          reject(new Error("Reverse geocode request failed"));
        }
      });
    });
  };

export const fetchAddressGeocode = async (
    street: string
  ): Promise<TFullAddress> => {
    return new Promise((resolve, reject) => {
      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ address: street }, (results, status) => {
        if (status === "OK" && results && results.length > 0) {
            resolve({
                country: results[0].address_components.find(
                  component => component.types.includes("country")
                )?.long_name || "",
                state: results[0].address_components.find(
                  component => component.types.includes("administrative_area_level_1")
                )?.long_name || "",
                city: results[0].address_components.find(
                  component => component.types.includes("administrative_area_level_2")
                )?.long_name || "",
                street: results[0].formatted_address,
                zip: results[0].address_components.find(
                  component => component.types.includes("postal_code")
                )?.long_name || "",
                lat: results[0].geometry.location.lat(),
                lng: results[0].geometry.location.lng()
              });
        } else {
          reject(new Error("Reverse geocode request failed"));
        }
      });
    });
  };