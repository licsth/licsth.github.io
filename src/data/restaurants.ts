export type Restaurant = {
  id: string;
  name: string;
  address: string;
  /** Overall rating out of 5. Any number works, e.g. 3.75 or 4.2. */
  rating: number;
  review: string;
  /** Coordinates for the map pin. Copy them from e.g. openstreetmap.org (right-click → "Show address"). */
  lat: number;
  lng: number;
};

// Placeholder entries — replace these with your own reviews.
export const restaurants: Restaurant[] = [
  {
    id: "moschmosch-da",
    name: "MoschMosch",
    address: "Marktpl. 13, 64283 Darmstadt",
    rating: 5,
    review:
      "Kellner weiß was wir essen und trinken.",
    lat: 49.8726874,
    lng: 8.6558338,
  },
];
