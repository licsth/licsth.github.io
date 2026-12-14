"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Restaurant } from "@/data/restaurants";
import { Stars, formatRating, ratingColor } from "./Rating";

// Leaflet touches `window` on import, so the map only renders in the browser.
const RestaurantMap = dynamic(() => import("./RestaurantMap"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center bg-cream-dark text-ink/50">
      <span className="animate-bounce text-3xl">🍽️</span>
    </div>
  ),
});

export default function RestaurantExplorer({ restaurants }: { restaurants: Restaurant[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const itemRefs = useRef(new Map<string, HTMLLIElement>());

  // When a pin is clicked, bring the matching card into view.
  useEffect(() => {
    if (selectedId) {
      itemRefs.current.get(selectedId)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [selectedId]);

  return (
    <div className="flex flex-1 flex-col gap-6 lg:min-h-0 lg:flex-row">
      <section aria-label="Reviews" className="lg:w-[28rem] lg:shrink-0 lg:overflow-y-auto lg:pr-2">
        <ul className="flex flex-col gap-4 p-1 pb-2">
          {restaurants.map((r) => {
            const selected = r.id === selectedId;
            return (
              <li
                key={r.id}
                ref={(el) => {
                  if (el) itemRefs.current.set(r.id, el);
                  else itemRefs.current.delete(r.id);
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(selected ? null : r.id)}
                  aria-pressed={selected}
                  className={`card w-full text-left ${
                    selected ? "card--selected" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="grid size-14 shrink-0 place-items-center rounded-full font-display text-lg font-semibold"
                      style={{ background: ratingColor(r.rating) }}
                    >
                      {formatRating(r.rating)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-display text-xl font-semibold leading-tight">{r.name}</h2>
                      <p className="mt-0.5 text-sm text-ink/60">{r.address}</p>
                      <div className="mt-1.5">
                        <Stars rating={r.rating} />
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 leading-relaxed text-ink/85">{r.review}</p>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        aria-label="Map"
        className="h-[60vh] overflow-hidden rounded-3xl shadow-[0_1px_2px_rgb(42_33_28/0.06),0_4px_14px_rgb(42_33_28/0.08)] lg:h-auto lg:flex-1"
      >
        <RestaurantMap restaurants={restaurants} selectedId={selectedId} onSelect={setSelectedId} />
      </section>
    </div>
  );
}
