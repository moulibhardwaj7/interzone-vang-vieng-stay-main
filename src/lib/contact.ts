// Verified business details supplied by the resort. The Google Maps link is the
// official short location URL the resort published; the coordinates below were
// resolved from that same link, so no API key or paid Google service is used.
export const CONTACT = {
  whatsappNumber: "8562088899887",
  whatsappDisplay: "+856 20 88899887",
  facebookUrl: "https://www.facebook.com/share/1Dgs4Fyi6P/?mibextid=wwXIfr",
  email: "interzone-resort@gmail.com",
  // Official Google Maps location (short link).
  googleMapsUrl: "https://maps.app.goo.gl/zRP2Gdv2e87obnrt9",
  // Free, keyless embed of the resort pin itself.
  mapEmbedUrl: "https://www.google.com/maps?q=18.9429279,102.4357408&z=16&output=embed",
  // Free, keyless "Get Directions" deep link: opens the Maps app on phones,
  // and turn-by-turn directions in the browser on desktop.
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=18.9429279,102.4357408",
  gps: "18.9429279, 102.4357408",
  // Local-format number the resort supplies for food orders (same line as the
  // international WhatsApp number above).
  restaurantOrderDisplay: "020 88899887",
};
export const RESTAURANT_HOURS = {
  opens: "07:30",
  lastFoodOrder: "21:30",
  lastDrinkOrder: "23:30",
} as const;
export const whatsappLink = (text: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
export const callLink = () => `tel:+${CONTACT.whatsappNumber}`;
