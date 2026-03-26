"use client";

import { useEffect } from "react";
import { GoogleMap, OverlayView, useJsApiLoader } from "@react-google-maps/api";
import { cn } from "@/utils/cn";
import type { ExploreParking } from "@/lib/parkings/types";
import { VOOM_MAP_DARK_STYLE } from "./mapDarkStyle";

const mapContainerStyle = { width: "100%", height: "100%" };

type Props = {
  apiKey: string;
  center: google.maps.LatLngLiteral;
  zoom: number;
  parkings: ExploreParking[];
  onMapLoad: (map: google.maps.Map) => void;
  onScriptReady: () => void;
};

export function ExploreGoogleMap({ apiKey, center, zoom, parkings, onMapLoad, onScriptReady }: Props) {
  const { isLoaded, loadError } = useJsApiLoader({
    id: "voom-google-maps",
    googleMapsApiKey: apiKey,
    version: "weekly",
  });

  useEffect(() => {
    if (isLoaded) onScriptReady();
  }, [isLoaded, onScriptReady]);

  if (loadError) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-slate-900 px-4 text-center text-sm text-slate-300">
        No se pudo cargar Google Maps. Revisa la clave y la facturación del proyecto en Google Cloud.
      </div>
    );
  }

  if (!isLoaded) {
    return <div className="absolute inset-0 animate-pulse bg-slate-900" aria-hidden />;
  }

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      mapContainerClassName="absolute inset-0 h-full w-full"
      center={center}
      zoom={zoom}
      onLoad={(map) => onMapLoad(map)}
      options={{
        styles: VOOM_MAP_DARK_STYLE,
        disableDefaultUI: true,
        zoomControl: false,
        gestureHandling: "greedy",
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
      }}
    >
      {parkings.map((p) => (
        <OverlayView
          key={`${p.slug}-${p.lat}-${p.lng}`}
          position={{ lat: p.lat, lng: p.lng }}
          mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
        >
          <div className="flex -translate-x-1/2 -translate-y-full flex-col items-center">
            <div
              className={cn(
                "whitespace-nowrap rounded-full border-2 border-white px-2.5 py-1 text-xs font-bold text-white shadow-lg",
                p.mapPinVariant === "primary" ? "bg-primary" : "bg-slate-700",
              )}
            >
              {p.mapPinPrice}
            </div>
            <div
              className={cn("h-2 w-0.5", p.mapPinVariant === "primary" ? "bg-primary" : "bg-slate-700")}
            />
          </div>
        </OverlayView>
      ))}
    </GoogleMap>
  );
}
