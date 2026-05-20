// LiveMap — mapa Leaflet/OpenStreetMap mostrando rota do motoboy → cliente.
// Sem chave de API. Simula movimento do motoboy ao longo de uma rota reta
// (suficiente para a demo; em produção use OSRM/Routes API).

import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Bike, Store } from "lucide-react";
import { renderToStaticMarkup } from "react-dom/server";

function divIcon(node: React.ReactNode, bg: string) {
  return L.divIcon({
    className: "",
    html: `<div style="background:${bg};box-shadow:0 6px 16px rgba(0,0,0,0.4);" class="h-10 w-10 rounded-full grid place-items-center border-2 border-white">
      ${renderToStaticMarkup(<>{node}</>)}
    </div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
}

type Props = {
  store: { lat: number; lng: number };
  destination: { lat: number; lng: number };
  driverStart?: { lat: number; lng: number };
  speedSec?: number;        // duração total da animação
  onProgress?: (pct: number) => void;
  className?: string;
};

export function LiveMap({ store, destination, driverStart, speedSec = 60, onProgress, className = "" }: Props) {
  const start = driverStart ?? store;
  const [driverPos, setDriverPos] = useState(start);
  const startedAt = useRef<number>(Date.now());

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const elapsed = (Date.now() - startedAt.current) / 1000;
      const pct = Math.min(1, elapsed / speedSec);
      // easing in-out
      const eased = pct < 0.5 ? 2 * pct * pct : 1 - Math.pow(-2 * pct + 2, 2) / 2;
      setDriverPos({
        lat: start.lat + (destination.lat - start.lat) * eased,
        lng: start.lng + (destination.lng - start.lng) * eased,
      });
      onProgress?.(pct);
      if (pct < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [destination.lat, destination.lng, start.lat, start.lng, speedSec, onProgress]);

  const center: [number, number] = [
    (store.lat + destination.lat) / 2,
    (store.lng + destination.lng) / 2,
  ];

  const storeIcon = divIcon(<Store size={16} color="white" strokeWidth={2.5} />, "#ff7a3a");
  const destIcon = divIcon(<div style={{ fontSize: 14, color: "white", fontWeight: "bold" }}>📍</div>, "#1f1f1f");
  const driverIcon = divIcon(<Bike size={18} color="white" strokeWidth={2.5} />, "#ff7a3a");

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-border ${className}`} style={{ minHeight: 260 }}>
      <MapContainer center={center} zoom={14} scrollWheelZoom={false} className="w-full h-full" style={{ minHeight: 260 }}>
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Polyline positions={[[start.lat, start.lng], [destination.lat, destination.lng]]} pathOptions={{ color: "#ff7a3a", weight: 4, dashArray: "8 6", opacity: 0.85 }} />
        <Marker position={[store.lat, store.lng]} icon={storeIcon}><Popup>MHouse Burguer</Popup></Marker>
        <Marker position={[destination.lat, destination.lng]} icon={destIcon}><Popup>Entrega</Popup></Marker>
        <Marker position={[driverPos.lat, driverPos.lng]} icon={driverIcon}><Popup>Motoboy a caminho</Popup></Marker>
      </MapContainer>
    </div>
  );
}
