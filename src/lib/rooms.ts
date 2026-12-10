const roomImages = (folder: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/images/rooms/${folder}/${i + 1}.jpg`);

export type RoomView = "river" | "garden";
export interface Room {
  id: string;
  name: string;
  units: number;
  price: number;
  adults: number;
  beds: number;
  view: RoomView;
  bath: "bathtub" | "shower";
  bathrooms: number;
  karaoke?: "small" | "large";
  images: string[];
}

export const ROOMS: Room[] = [
  { id: "bungalow-river", name: "Bungalow River View", units: 5, price: 40, adults: 2, beds: 1, view: "river", bath: "bathtub", bathrooms: 1, images: roomImages("bungalow-river-view", 11) },
  { id: "bungalow-garden", name: "Bungalow Garden View", units: 4, price: 35, adults: 2, beds: 1, view: "garden", bath: "shower", bathrooms: 1, images: roomImages("bungalow-garden-view", 6) },
  { id: "galaxy", name: "Galaxy House", units: 6, price: 30, adults: 2, beds: 1, view: "garden", bath: "shower", bathrooms: 1, images: roomImages("galaxy-house", 7) },
  { id: "nordic-1", name: "Nordic House (1 Bedroom)", units: 1, price: 45, adults: 2, beds: 1, view: "garden", bath: "shower", bathrooms: 1, images: roomImages("nordic-house-with-1-bedroom", 10) },
  { id: "nordic-2", name: "Nordic House (2 Bedrooms)", units: 4, price: 55, adults: 4, beds: 2, view: "garden", bath: "shower", bathrooms: 1, images: roomImages("nordic-house-with-2-bedrooms", 11) },
  { id: "twin-small", name: "Twin Nordic House with Small Karaoke Room", units: 1, price: 150, adults: 8, beds: 4, view: "garden", bath: "shower", bathrooms: 2, karaoke: "small", images: roomImages("twin-nordic-house-with-small-party-room", 9) },
  { id: "twin-large", name: "Twin Nordic House with Large Karaoke Room", units: 1, price: 180, adults: 8, beds: 4, view: "garden", bath: "shower", bathrooms: 2, karaoke: "large", images: roomImages("twin-nordic-house-with-large-party-room", 19) },
];

export const EXTRA_BED_PRICE = 10;
export const PICKUP_PRICE = 5;
export const LOCAL_TRANSFER_TIERS = [
  { maxGuests: 4, price: 15 },
  { maxGuests: 6, price: 20 },
  { maxGuests: 8, price: 25 },
  { maxGuests: 10, price: 30 },
] as const;
export const AIRPORT_TRANSFER = { minPrice: 100, maxPrice: 140, minGuests: 4, maxGuests: 10 } as const;

export function calculatePickup(passengers: number) {
  if (passengers <= 0) return 0;
  if (passengers < 4) return passengers * PICKUP_PRICE;
  return LOCAL_TRANSFER_TIERS.find((tier) => passengers <= tier.maxGuests)?.price ?? passengers * PICKUP_PRICE;
}
export const DEPOSIT_RATE = 0.5;

export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const a = Date.parse(checkIn);
  const b = Date.parse(checkOut);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.max(0, Math.round((b - a) / 86400000));
}

export interface QuoteInput {
  roomPrice: number;
  nights: number;
  adults: number;
  children: number;
  extraBeds: boolean;
  pickup: boolean;
}

export function calculateQuote(q: QuoteInput) {
  const room = q.roomPrice * q.nights;
  const extraBed = q.extraBeds ? q.children * EXTRA_BED_PRICE * q.nights : 0;
  const pickup = q.pickup ? calculatePickup(q.adults + q.children) : 0;
  const total = room + extraBed + pickup;
  return { room, extraBed, pickup, total, deposit: total * DEPOSIT_RATE };
}
