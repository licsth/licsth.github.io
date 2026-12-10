import type { Metadata } from "next";
import Link from "next/link";
import Prose from "@/components/Prose";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
};

// Like the old Jekyll 404: send unknown URLs back to the home page.
export default function NotFound() {
  return (
    <Prose>
      <meta httpEquiv="refresh" content="0; url=/" />
      <p>
        Seite nicht gefunden. <Link href="/">Zur Startseite</Link>
      </p>
    </Prose>
  );
}
