import { describe, expect, it } from "vitest";
import { CONTACT, RESTAURANT_HOURS, callLink, whatsappLink } from "@/lib/contact";

describe("resort contact destinations", () => {
  it("opens the restaurant at 07:30", () => expect(RESTAURANT_HOURS.opens).toBe("07:30"));
  it("takes the last food order at 21:30", () => expect(RESTAURANT_HOURS.lastFoodOrder).toBe("21:30"));
  it("takes the last drink order at 23:30", () => expect(RESTAURANT_HOURS.lastDrinkOrder).toBe("23:30"));
  it("uses the supplied food-order number", () => {
    expect(CONTACT.restaurantOrderDisplay).toBe("020 88899887");
    expect(callLink()).toBe("tel:+8562088899887");
    expect(new URL(whatsappLink("Food order")).pathname).toBe("/8562088899887");
  });
  it("sends WhatsApp enquiries to the exact supplied number", () => {
    const url = new URL(whatsappLink("Tour enquiry + lunch"));
    expect(url.pathname).toBe("/8562088899887");
    expect(url.searchParams.get("text")).toBe("Tour enquiry + lunch");
  });
  it("displays the corrected WhatsApp number", () => expect(CONTACT.whatsappDisplay).toBe("+856 20 88899887"));
  it("calls the exact supplied number", () => expect(callLink()).toBe("tel:+8562088899887"));
  it("opens the supplied Facebook page", () => expect(CONTACT.facebookUrl).toBe("https://www.facebook.com/share/1Dgs4Fyi6P/?mibextid=wwXIfr"));
  it("opens the resort's official Google Maps location", () => {
    expect(CONTACT.googleMapsUrl).toBe("https://maps.app.goo.gl/zRP2Gdv2e87obnrt9");
  });
  it("sends Get Directions to the resort pin with no API key", () => {
    const url = new URL(CONTACT.directionsUrl);
    expect(`${url.origin}${url.pathname}`).toBe("https://www.google.com/maps/dir/");
    expect(url.searchParams.get("api")).toBe("1");
    expect(url.searchParams.get("destination")).toBe("18.9429279,102.4357408");
    expect(CONTACT.directionsUrl).not.toContain("key=");
  });
  it("embeds the resort pin, not a generic town search, and needs no key", () => {
    expect(CONTACT.mapEmbedUrl).toContain("18.9429279,102.4357408");
    expect(CONTACT.mapEmbedUrl).not.toContain("key=");
  });
  it("shows the coordinates resolved from the official location", () => expect(CONTACT.gps).toBe("18.9429279, 102.4357408"));
  it("shows the resort's official email as a mailto link", () => {
    expect(CONTACT.email).toBe("interzone-resort@gmail.com");
    expect(`mailto:${CONTACT.email}`).toBe("mailto:interzone-resort@gmail.com");
  });
});