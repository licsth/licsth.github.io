import type { ReactNode } from "react";

/** Centered typography container (the old Jekyll "default" layout). */
export default function Prose({ children }: { children: ReactNode }) {
  return (
    <main className="prose mx-auto my-10 px-4 dark:prose-invert prose-a:no-underline prose-a:hover:text-purple-500 dark:prose-a:hover:text-purple-400 prose-a:transition">
      {children}
    </main>
  );
}
