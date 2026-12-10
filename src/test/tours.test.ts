import { describe, expect, it } from "vitest";
import { FULL_DAY_TOURS, HALF_DAY_TOURS, TOUR_SCHEDULE } from "@/lib/tours";

describe("retail tour rates", () => {
  it.each([[1, 20], [2, 24], [3, 30], [4, 24], [5, 20]])("full-day program %i costs $%i", (id, price) => {
    expect(FULL_DAY_TOURS.find((tour) => tour.id === id)?.price).toBe(price);
  });
  it.each([[1, 15], [2, 13], [3, 18], [4, 20], [5, 15], [6, 10], [7, 6], [8, 10], [9, 13]])("half-day program %i costs $%i", (id, price) => {
    expect(HALF_DAY_TOURS.find((tour) => tour.id === id)?.price).toBe(price);
  });
  it("includes lunch for full-day tours", () => expect(TOUR_SCHEDULE.full.lunch).toBe(true));
  it("excludes lunch for half-day tours", () => expect(TOUR_SCHEDULE.half.lunch).toBe(false));
  it("picks up full-day guests at 9–9:30 AM", () => expect(TOUR_SCHEDULE.full.pickup).toEqual(["09:00", "09:30"]));
  it("returns full-day guests around 5 PM", () => expect(TOUR_SCHEDULE.full.returnAround).toBe("17:00"));
  it("offers half-day morning pickup at 9–9:30 AM", () => expect(TOUR_SCHEDULE.half.morning).toEqual(["09:00", "09:30"]));
  it("offers half-day afternoon pickup at 1–1:30 PM", () => expect(TOUR_SCHEDULE.half.afternoon).toEqual(["13:00", "13:30"]));
});