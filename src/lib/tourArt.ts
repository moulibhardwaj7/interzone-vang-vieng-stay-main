import type { Key } from "@/lib/i18n";

type Theme = {
  bgStart: string;
  bgEnd: string;
  accent: string;
  badge: string;
  label: string;
};

const THEMES: Record<string, Theme> = {
  climbing: {
    bgStart: "#7c2d12",
    bgEnd: "#ea580c",
    accent: "#fde047",
    badge: "CLIMB",
    label: "Karst Rock Climbing",
  },
  kayak: {
    bgStart: "#0f766e",
    bgEnd: "#0284c7",
    accent: "#99f6e4",
    badge: "RIVER",
    label: "Nam Song Kayak & Tube",
  },
  zipline: {
    bgStart: "#14532d",
    bgEnd: "#16a34a",
    accent: "#bef264",
    badge: "CANOPY",
    label: "Jungle Zipline",
  },
  lagoon: {
    bgStart: "#0369a1",
    bgEnd: "#06b6d4",
    accent: "#bae6fd",
    badge: "LAGOON",
    label: "Blue Lagoon Swim",
  },
  cave: {
    bgStart: "#312e81",
    bgEnd: "#6d28d9",
    accent: "#ddd6fe",
    badge: "CAVE",
    label: "Limestone Caves",
  },
  top: {
    bgStart: "#78350f",
    bgEnd: "#d97706",
    accent: "#fef08a",
    badge: "VIEW",
    label: "Summit Viewpoint",
  },
};

function pickTheme(activities: readonly Key[]): Theme {
  if (activities.includes("tour.climbing")) return THEMES.climbing;
  if (activities.includes("tour.lagoon3") || activities.includes("tour.lagoon2") || activities.includes("tour.lagoon1")) return THEMES.lagoon;
  if (activities.includes("tour.cave") || activities.includes("tour.elephant") || activities.includes("tour.water") || activities.includes("tour.tubing")) return THEMES.cave;
  if (activities.includes("tour.kayak")) return THEMES.kayak;
  if (activities.includes("tour.zipline")) return THEMES.zipline;
  return THEMES.top;
}

export function getTourArtwork(activities: readonly Key[]): { src: string; alt: string } {
  const t = pickTheme(activities);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="320" height="200">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${t.bgStart}"/>
        <stop offset="100%" stop-color="${t.bgEnd}"/>
      </linearGradient>
    </defs>
    <rect width="320" height="200" rx="18" fill="url(#g)"/>
    <circle cx="265" cy="46" r="34" fill="${t.accent}" fill-opacity="0.22"/>
    <path d="M0 155 Q75 118 150 152 T320 140 L320 200 L0 200 Z" fill="#09090b" fill-opacity="0.28"/>
    <path d="M18 165 L78 88 L128 145 L176 74 L246 165 Z" fill="#ffffff" fill-opacity="0.14"/>
    <rect x="18" y="18" width="84" height="26" rx="13" fill="#09090b" fill-opacity="0.35"/>
    <text x="60" y="35" text-anchor="middle" fill="${t.accent}" font-family="system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="1.2">${t.badge}</text>
    <text x="20" y="132" fill="#ffffff" font-family="Georgia, serif" font-size="18" font-weight="700">${t.label}</text>
    <text x="20" y="154" fill="${t.accent}" font-family="system-ui, sans-serif" font-size="11" letter-spacing="0.8">VANG VIENG · LAOS</text>
  </svg>`;
  return {
    src: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`,
    alt: t.label,
  };
}
