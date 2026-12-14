/** Formats a rating like 4.25 → "4.25", 4.5 → "4.5", 4 → "4". */
export function formatRating(rating: number) {
  return String(Math.round(rating * 100) / 100);
}

/** The colour of a rating, from tomato (low) to mint (high). */
export function ratingColor(rating: number) {
  if (rating >= 4.5) return "var(--color-mint)";
  if (rating >= 3.5) return "var(--color-mustard)";
  if (rating >= 2.5) return "var(--color-peach)";
  return "var(--color-tomato)";
}

/** Five stars, filled proportionally to a (possibly fractional) rating out of 5. */
export function Stars({ rating }: { rating: number }) {
  const percent = Math.max(0, Math.min(5, rating)) * 20;
  const star = "★★★★★";
  return (
    <span
      className="relative inline-block text-lg leading-none tracking-wider"
      role="img"
      aria-label={`${formatRating(rating)} out of 5 stars`}
    >
      <span className="text-ink/15">{star}</span>
      <span
        className="absolute inset-0 overflow-hidden whitespace-nowrap text-ink"
        style={{ width: `${percent}%` }}
      >
        {star}
      </span>
    </span>
  );
}
