import { describe, it, expect } from "vitest";
import { AIRPORT_TRANSFER, calculatePickup, calculateQuote, nightsBetween } from "@/lib/rooms";

describe("booking quote", () => {
  it.each([[1, 5], [2, 10], [3, 15], [4, 15], [5, 20], [6, 20], [7, 25], [8, 25], [9, 30], [10, 30]])("pickup for %i guests costs $%i", (guests, price) => {
    expect(calculatePickup(guests)).toBe(price);
    expect(calculateQuote({ roomPrice: 40, nights: 1, adults: guests, children: 0, extraBeds: false, pickup: true }).pickup).toBe(price);
  });
  it("quotes airport vehicles at $100–$140", () => {
    expect([AIRPORT_TRANSFER.minPrice, AIRPORT_TRANSFER.maxPrice]).toEqual([100, 140]);
  });
  it("advertises airport vehicles for 4–10 guests", () => {
    expect([AIRPORT_TRANSFER.minGuests, AIRPORT_TRANSFER.maxGuests]).toEqual([4, 10]);
  });
  it("charges room rate per night", () => {
    expect(calculateQuote({ roomPrice: 40, nights: 3, adults: 2, children: 0, extraBeds: false, pickup: false }).total).toBe(120);
  });
  it("adds $10 per child per night for extra beds", () => {
    expect(calculateQuote({ roomPrice: 40, nights: 2, adults: 2, children: 1, extraBeds: true, pickup: false }).extraBed).toBe(20);
  });
  it("adds $5 per person pickup", () => {
    expect(calculateQuote({ roomPrice: 35, nights: 1, adults: 2, children: 1, extraBeds: false, pickup: true }).pickup).toBe(15);
  });
  it("requires a 50% deposit", () => {
    expect(calculateQuote({ roomPrice: 55, nights: 2, adults: 4, children: 0, extraBeds: false, pickup: false }).deposit).toBe(55);
  });
  it("counts nights between dates", () => {
    expect(nightsBetween("2026-01-01", "2026-01-04")).toBe(3);
  });
});
