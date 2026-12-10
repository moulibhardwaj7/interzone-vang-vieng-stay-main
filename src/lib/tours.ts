import type { Key, Lang } from "@/lib/i18n";

export interface Tour { id: number; activities: Key[]; price: number }
export const TOUR_SCHEDULE = {
  full: { lunch: true, pickup: ["09:00", "09:30"], returnAround: "17:00" },
  half: { lunch: false, morning: ["09:00", "09:30"], afternoon: ["13:00", "13:30"] },
} as const;
export const FULL_DAY_TOURS: Tour[] = [
  { id: 1, activities: ["tour.zipline", "tour.kayak", "tour.cave", "tour.tubing", "tour.lagoon1"], price: 20 },
  { id: 2, activities: ["tour.zipline", "tour.kayak", "tour.cave", "tour.tubing", "tour.lagoon2"], price: 24 },
  { id: 3, activities: ["tour.zipline", "tour.kayak", "tour.cave", "tour.tubing", "tour.lagoon3"], price: 30 },
  { id: 4, activities: ["tour.elephant", "tour.water", "tour.zipline", "tour.kayak", "tour.lagoon1"], price: 24 },
  { id: 5, activities: ["tour.zipline", "tour.kayak", "tour.none", "tour.lagoon1"], price: 20 },
  { id: 6, activities: ["tour.climbing", "tour.kayak", "tour.lagoon1"], price: 26 },
];
export const HALF_DAY_TOURS: Tour[] = [
  { id: 1, activities: ["tour.zipline", "tour.kayak", "tour.tubing"], price: 15 },
  { id: 2, activities: ["tour.zipline", "tour.kayak"], price: 13 },
  { id: 3, activities: ["tour.zipline", "tour.kayak", "tour.lagoon1"], price: 18 },
  { id: 4, activities: ["tour.zipline", "tour.lagoon1", "tour.top"], price: 20 },
  { id: 5, activities: ["tour.zipline", "tour.lagoon1"], price: 15 },
  { id: 6, activities: ["tour.zipline"], price: 10 },
  { id: 7, activities: ["tour.kayak"], price: 6 },
  { id: 8, activities: ["tour.kayak", "tour.tubing"], price: 10 },
  { id: 9, activities: ["tour.kayak", "tour.lagoon1"], price: 13 },
  { id: 10, activities: ["tour.climbing", "tour.top"], price: 18 },
];

export function tourScheduleText(t: (key: Key) => string, lang: Lang, full: boolean) {
  const time = (value: string) => new Intl.DateTimeFormat(lang, { hour: "numeric", minute: "2-digit", timeZone: "UTC", hour12: lang !== "th" }).format(new Date(`2026-01-01T${value}:00Z`));
  const morning = full ? TOUR_SCHEDULE.full.pickup : TOUR_SCHEDULE.half.morning;
  const values: Record<string, string> = {
    start: time(morning[0]), end: time(morning[1]),
    return: time(TOUR_SCHEDULE.full.returnAround),
    afternoonStart: time(TOUR_SCHEDULE.half.afternoon[0]),
    afternoonEnd: time(TOUR_SCHEDULE.half.afternoon[1]),
  };
  return t(full ? "tour.fullTime" : "tour.halfTime").replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
