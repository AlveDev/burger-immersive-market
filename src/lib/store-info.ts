// Informações reais do MHouse Burguer (Instadelivery)
// Endereço/telefone exatos: confirmar com o lojista — placeholder editável.

export const STORE_INFO = {
  name: "MHouse Burguer",
  tagline: "Smash autoral, ingredientes selecionados",
  rating: 5.0,
  ratingCount: 380,
  cashbackPercent: 2,
  minOrder: 20,
  hours: {
    open: "17:50",
    close: "23:00",
    days: "Terça a Domingo",
  },
  delivery: {
    avgMinutes: 45,
    radiusKm: 8,
  },
  phone: "+55 11 00000-0000", // TODO: confirmar com o lojista
  whatsapp: "5511000000000",   // TODO: confirmar com o lojista
  instagram: "https://instagram.com/mhouseburguer",
  instadelivery: "https://instadelivery.com.br/mhouseburguer",
  address: {
    street: "Endereço a confirmar",
    city: "São Paulo",
    state: "SP",
    cep: "00000-000",
    lat: -23.5505,
    lng: -46.6333,
  },
} as const;

export type StoreInfo = typeof STORE_INFO;
