export interface TourArtEntry {
  src: string;
  alt: string;
}

const FULL_DAY_ART: Record<number, TourArtEntry> = {
  1: {
    src: encodeURI("/tours/full-day/Tour No1.jpeg"),
    alt: "Full Day Tour #1 in Vang Vieng, Laos",
  },
  2: {
    src: encodeURI("/tours/full-day/Tour No2.jpeg"),
    alt: "Full Day Tour #2 in Vang Vieng, Laos",
  },
  3: {
    src: encodeURI("/tours/full-day/Tour No3.jpeg"),
    alt: "Full Day Tour #3 in Vang Vieng, Laos",
  },
  4: {
    src: encodeURI("/tours/full-day/Tour No4.jpeg"),
    alt: "Full Day Tour #4 in Vang Vieng, Laos",
  },
  5: {
    src: encodeURI("/tours/full-day/Tour No5.jpeg"),
    alt: "Full Day Tour #5 in Vang Vieng, Laos",
  },
  6: {
    src: encodeURI("/tours/full-day/Tour No6.jpeg"),
    alt: "Full Day Tour #6 in Vang Vieng, Laos",
  },
};

const HALF_DAY_ART: Record<number, TourArtEntry> = {
  1: {
    src: encodeURI("/tours/half-day/HD Tour1.jpeg"),
    alt: "Half Day Tour #1 in Vang Vieng, Laos",
  },
  2: {
    src: encodeURI("/tours/half-day/HD Tour2.jpeg"),
    alt: "Half Day Tour #2 in Vang Vieng, Laos",
  },
  3: {
    src: encodeURI("/tours/half-day/HD Tour3.jpeg"),
    alt: "Half Day Tour #3 in Vang Vieng, Laos",
  },
  4: {
    src: encodeURI("/tours/half-day/HD Tour4.jpeg"),
    alt: "Half Day Tour #4 in Vang Vieng, Laos",
  },
  5: {
    src: encodeURI("/tours/half-day/HD Tour5.jpeg"),
    alt: "Half Day Tour #5 in Vang Vieng, Laos",
  },
  6: {
    src: encodeURI("/tours/half-day/HD Tour6.jpeg"),
    alt: "Half Day Tour #6 in Vang Vieng, Laos",
  },
  7: {
    src: encodeURI("/tours/half-day/HD Tour7.jpeg"),
    alt: "Half Day Tour #7 in Vang Vieng, Laos",
  },
  8: {
    src: encodeURI("/tours/half-day/HD Tour8.jpeg"),
    alt: "Half Day Tour #8 in Vang Vieng, Laos",
  },
  9: {
    src: encodeURI("/tours/half-day/HD Tour9.jpeg"),
    alt: "Half Day Tour #9 in Vang Vieng, Laos",
  },
  10: {
    src: encodeURI("/tours/half-day/HD Tour10.jpeg"),
    alt: "Half Day Tour #10 in Vang Vieng, Laos",
  },
};

export function getTourArt(
  category: "full-day" | "half-day",
  tourNumber: number
): TourArtEntry | undefined {
  return category === "full-day"
    ? FULL_DAY_ART[tourNumber]
    : HALF_DAY_ART[tourNumber];
}
