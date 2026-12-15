import React, { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import axios from "axios";
import "leaflet/dist/leaflet.css";
import useIsMobile from "@/hooks/useInMobile";
import {
  hasGoogleMapsKey,
  isGoogleMapsAvailable,
  loadGoogleMaps,
  markGoogleMapsFailed,
  onGoogleMapsFailure,
} from "@/services/googleMapsLoader";

function GoogleMapBox({ coords, address, onFallback }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    const gmaps = window.google?.maps;
    if (!el || !gmaps?.Map || !coords) {
      onFallback?.();
      return;
    }

    try {
      const position = { lat: Number(coords[0]), lng: Number(coords[1]) };
      const map = new gmaps.Map(el, {
        center: position,
        zoom: 14,
        mapTypeControl: false,
        streetViewControl: false,
      });

      const marker = new gmaps.Marker({
        map,
        position,
        title: address || `Lat: ${coords[0]}, Lng: ${coords[1]}`,
      });

      const infoWindow = new gmaps.InfoWindow({
        content: `<div style="font-size:12px;">${address || `Lat: ${coords[0]}, Lng: ${coords[1]}`}</div>`,
      });

      marker.addListener("click", () => infoWindow.open(map, marker));

      return () => {
        infoWindow.close();
        marker.setMap(null);
      };
    } catch {
      markGoogleMapsFailed();
      onFallback?.();
    }
  }, [coords, address, onFallback]);

  return <div ref={containerRef} style={{ width: "100%", height: "100%" }} />;
}

const MapBox = ({ address, lat, lng }) => {
  const [coords, setCoords] = useState(null);
  const [useGoogle, setUseGoogle] = useState(() => isGoogleMapsAvailable());
  const isMobile = useIsMobile();

  useEffect(() => {
    let mounted = true;
    const unsubscribe = onGoogleMapsFailure(() => {
      if (mounted) setUseGoogle(false);
    });

    if (hasGoogleMapsKey() && !isGoogleMapsAvailable()) {
      loadGoogleMaps().then((ok) => {
        if (mounted) setUseGoogle(ok);
      });
    }

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    let active = true;

    const fetchCoords = async () => {
      if (lat && lng) {
        if (active) setCoords([parseFloat(lat), parseFloat(lng)]);
        return;
      }

      if (!address) return;

      // Try Google Geocoder first if available
      try {
        const ready = await loadGoogleMaps();
        if (ready && isGoogleMapsAvailable() && window.google?.maps?.Geocoder) {
          const googleCoords = await new Promise((resolve, reject) => {
            const geocoder = new window.google.maps.Geocoder();
            geocoder.geocode({ address }, (results, status) => {
              if (status === "OK" && results?.[0]?.geometry?.location) {
                resolve([
                  results[0].geometry.location.lat(),
                  results[0].geometry.location.lng(),
                ]);
              } else {
                reject(new Error(`Google Geocoder status: ${status}`));
              }
            });
          });
          if (active) setCoords(googleCoords);
          return;
        }
      } catch {
        // Fall through to Nominatim
      }

      // Fallback to OpenStreetMap Nominatim
      try {
        const res = await axios.get(
          "https://nominatim.openstreetmap.org/search",
          {
            params: { q: address, format: "json", limit: 1 },
          }
        );
        if (active && res.data.length > 0) {
          const { lat: foundLat, lon: foundLon } = res.data[0];
          setCoords([parseFloat(foundLat), parseFloat(foundLon)]);
        } else if (active) {
          console.error("No location found for this address");
        }
      } catch (error) {
        console.error("Geocoding error:", error);
      }
    };

    fetchCoords();
    return () => {
      active = false;
    };
  }, [address, lat, lng]);

  if (!coords) return <p>Finding location...</p>;

  return (
    <div
      style={{
        width: "100%",
        marginTop: "30px",
        height: "300px",
        borderRadius: "12px",
        overflow: "hidden",
        zIndex: 0,
        position: "relative",
        touchAction: "pan-y",
      }}
    >
      {useGoogle ? (
        <GoogleMapBox
          coords={coords}
          address={address}
          onFallback={() => setUseGoogle(false)}
        />
      ) : (
        <MapContainer
          center={coords}
          zoom={14}
          style={{ width: "100%", height: "100%" }}
          dragging={!isMobile}
          touchZoom={true}
          scrollWheelZoom={false}
          doubleClickZoom={true}
          zoomControl={true}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          <Marker position={coords}>
            <Popup>{address || `Lat: ${coords[0]}, Lng: ${coords[1]}`}</Popup>
          </Marker>
        </MapContainer>
      )}
    </div>
  );
};

export default MapBox;
