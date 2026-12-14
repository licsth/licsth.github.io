"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useMemo } from "react";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import type { Restaurant } from "@/data/restaurants";
import { formatRating, ratingColor } from "./Rating";

type Props = {
  restaurants: Restaurant[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

function pinIcon(r: Restaurant, selected: boolean) {
  return L.divIcon({
    className: "",
    iconSize: [44, 44],
    iconAnchor: [22, 44],
    html: `<div class="pin${selected ? " pin--selected" : ""}" style="--pin:${ratingColor(r.rating)}"><span>${formatRating(r.rating)}</span></div>`,
  });
}

/** Fits all pins in view on load, and flies to the selected pin. */
function MapController({
  restaurants,
  selectedId,
}: Pick<Props, "restaurants" | "selectedId">) {
  const map = useMap();

  useEffect(() => {
    if (restaurants.length === 0) return;
    const bounds = L.latLngBounds(restaurants.map((r) => [r.lat, r.lng]));
    map.fitBounds(bounds, { padding: [60, 60], maxZoom: 15 });
  }, [map, restaurants]);

  useEffect(() => {
    const r = restaurants.find((x) => x.id === selectedId);
    if (r) map.flyTo([r.lat, r.lng], Math.max(map.getZoom(), 14), { duration: 0.6 });
  }, [map, restaurants, selectedId]);

  return null;
}

export default function RestaurantMap({ restaurants, selectedId, onSelect }: Props) {
  const center = useMemo<[number, number]>(() => {
    if (restaurants.length === 0) return [51.1657, 10.4515];
    const lat = restaurants.reduce((s, r) => s + r.lat, 0) / restaurants.length;
    const lng = restaurants.reduce((s, r) => s + r.lng, 0) / restaurants.length;
    return [lat, lng];
  }, [restaurants]);

  return (
    <MapContainer center={center} zoom={12} scrollWheelZoom className="h-full w-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {restaurants.map((r) => (
        <Marker
          key={r.id}
          position={[r.lat, r.lng]}
          icon={pinIcon(r, r.id === selectedId)}
          zIndexOffset={r.id === selectedId ? 1000 : 0}
          title={r.name}
          eventHandlers={{ click: () => onSelect(r.id) }}
        />
      ))}
      <MapController restaurants={restaurants} selectedId={selectedId} />
    </MapContainer>
  );
}
