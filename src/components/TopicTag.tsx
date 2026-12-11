export type Topic = "OSD" | "TSP" | "Paging" | "Incremental optimization";

/** Fixed topic → color mapping. Class strings must stay literal so Tailwind picks them up. */
const topicColors: Record<Topic, string> = {
  OSD: "bg-rose-50 text-rose-800 ring-rose-200 dark:bg-rose-950/50 dark:text-rose-200 dark:ring-rose-900",
  TSP: "bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:ring-amber-900",
  Paging: "bg-indigo-50 text-indigo-800 ring-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-200 dark:ring-indigo-900",
  "Incremental optimization":
    "bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-200 dark:ring-emerald-900",
};

export default function TopicTag({ topic }: { topic: Topic }) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ring-1 ${topicColors[topic]}`}>
      {topic}
    </span>
  );
}
