import type { Metadata } from "next";
import RestaurantExplorer from "@/components/RestaurantExplorer";
import { restaurants } from "@/data/restaurants";

export const metadata: Metadata = {
  title: "Omnomnom",
  description: "Jans und Lindas Omnomnomliste",
};

export default function Restaurants() {
  const sorted = [...restaurants].sort((a, b) => b.rating - a.rating);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-5 sm:p-8 lg:h-dvh">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Jans und Lindas Omnomnomliste
        </h1>
      </header>
      <RestaurantExplorer restaurants={sorted} />
    </main>
  );
}
