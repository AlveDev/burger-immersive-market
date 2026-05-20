// Frete por CEP — usa ViaCEP (público, sem chave) + Nominatim para geocoding,
// e cálculo haversine para distância. Regras vêm de settings.

import { settingsService } from "./settings.service";

export type CepInfo = {
  cep: string;
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  lat?: number;
  lng?: number;
};

const cepCache = new Map<string, CepInfo>();

export async function lookupCep(rawCep: string): Promise<CepInfo | null> {
  const cep = rawCep.replace(/\D/g, "");
  if (cep.length !== 8) return null;
  if (cepCache.has(cep)) return cepCache.get(cep)!;

  try {
    const r = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!r.ok) return null;
    const data = await r.json();
    if (data.erro) return null;

    const info: CepInfo = {
      cep,
      street: data.logradouro ?? "",
      neighborhood: data.bairro ?? "",
      city: data.localidade ?? "",
      state: data.uf ?? "",
    };

    // Geocoding leve via Nominatim (best-effort, sem bloquear)
    try {
      const geo = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(`${info.street}, ${info.neighborhood}, ${info.city}, ${info.state}`)}`,
        { headers: { "Accept-Language": "pt-BR" } }
      ).then((x) => x.json());
      if (Array.isArray(geo) && geo[0]) {
        info.lat = parseFloat(geo[0].lat);
        info.lng = parseFloat(geo[0].lon);
      }
    } catch { /* offline OK */ }

    cepCache.set(cep, info);
    return info;
  } catch {
    return null;
  }
}

export function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export type ShippingQuote = {
  ok: boolean;
  reason?: string;
  price: number;
  distanceKm: number;
  etaMin: number;
  address: string;
  destination?: { lat: number; lng: number };
};

export async function quoteShipping(rawCep: string, subtotal = 0): Promise<ShippingQuote> {
  const settings = await settingsService.get();
  const info = await lookupCep(rawCep);

  if (!info) {
    return { ok: false, reason: "CEP inválido", price: 0, distanceKm: 0, etaMin: 0, address: "" };
  }

  // Bairro listado em zonas → taxa fixa
  const zone = settings.shipping.zones.find(
    (z) => z.neighborhood.toLowerCase() === info.neighborhood.toLowerCase()
  );

  let distanceKm = 0;
  if (info.lat && info.lng) {
    distanceKm = haversineKm(
      { lat: settings.storeLat, lng: settings.storeLng },
      { lat: info.lat, lng: info.lng }
    );
  } else {
    // Fallback: estima 1-5km pelo último dígito do CEP
    distanceKm = 1 + (parseInt(info.cep.slice(-1), 10) % 5);
  }

  if (distanceKm > settings.shipping.maxRadiusKm) {
    return {
      ok: false,
      reason: `Fora da área de entrega (${distanceKm.toFixed(1)}km > ${settings.shipping.maxRadiusKm}km)`,
      price: 0, distanceKm, etaMin: 0,
      address: `${info.neighborhood}, ${info.city}`,
    };
  }

  let price = zone
    ? zone.price
    : Math.round((settings.shipping.baseFee + distanceKm * settings.shipping.perKm) * 100) / 100;

  if (settings.shipping.freeAbove > 0 && subtotal >= settings.shipping.freeAbove) price = 0;

  const etaMin = Math.round(settings.shipping.etaMin + distanceKm * 2);

  return {
    ok: true,
    price,
    distanceKm,
    etaMin,
    address: `${info.street ? info.street + ", " : ""}${info.neighborhood}, ${info.city}/${info.state}`,
    destination: info.lat && info.lng ? { lat: info.lat, lng: info.lng } : undefined,
  };
}
