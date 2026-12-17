// Rough draft: all content below is placeholder and needs filling in.
import { Fragment } from "react";
import Image from "next/image";
import TopicTag, { type Topic } from "@/components/TopicTag";

const links = [
  { label: "GitHub", href: "https://github.com/licsth" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/linda-thelen-765b97151/",
  },
];

// From dblp: https://dblp.org/pid/420/9916.html
// The title links to the first venue that has an href.
const publications: {
  title: string;
  authors: string;
  venues: { name: string; href?: string }[];
  topics: Topic[];
}[] = [
  {
    title: "Tight Bounds for Non-Clairvoyant Service with Delay on the Line",
    authors:
      "Marcin Bienkowski, Martin Böhm, Yann Disser, Jiří Sgall, Linda Thelen",
    venues: [
      {
        name: "arXiv preprint, 2026",
        href: "https://doi.org/10.48550/arXiv.2612.26361",
      },
    ],
    topics: ["OSD"],
  },
  {
    title: "Cumulative Incremental Maximization of Decreasing Sequences",
    authors: "Julian Born, Yann Disser, Maximilian J. Stahlberg, Linda Thelen",
    venues: [
      // Proceedings not yet published: add the DOI here once they are.
      { name: "WAOA 2026 (to appear)" },
      {
        name: "arXiv preprint",
        href: "https://doi.org/10.48550/arXiv.2612.24552",
      },
    ],
    topics: ["Incremental"],
  },
  {
    title: "Tight Weighted Paging with Delay via Mirror Descent",
    authors: "Julian Born, Yann Disser, Linda Thelen",
    venues: [
      {
        name: "arXiv preprint, 2026",
        href: "https://doi.org/10.48550/arXiv.2610.24655",
      },
    ],
    topics: ["Paging", "OSD"],
  },
  {
    title:
      "Two Holes Make a Difference: Deterministic Paging with Delay and Deadlines",
    authors: "Darya Melnyk, Linda Thelen, Yuyi Wang",
    venues: [
      {
        name: "arXiv preprint, 2026",
        href: "https://doi.org/10.48550/arXiv.2610.18767",
      },
    ],
    topics: ["Paging", "OSD"],
  },
  {
    title: "Improved Bounds for Online TSP on the Half-Line",
    authors: "Júlia Baligács, Yann Disser, Linda Thelen",
    venues: [
      { name: "SWAT 2026", href: "https://doi.org/10.4230/LIPIcs.SWAT.2026.4" },
      {
        name: "arXiv preprint",
        href: "https://doi.org/10.48550/arXiv.2611.24385",
      },
    ],
    topics: ["TSP"],
  },
  {
    title:
      "A Tight Lower Bound for Online Service with Deadlines and Lazy Server",
    authors: "Yann Disser, Linda Thelen",
    venues: [
      {
        name: "ISAAC 2025",
        href: "https://doi.org/10.4230/LIPIcs.ISAAC.2025.26",
      },
    ],
    topics: ["OSD"],
  },
];

const events: {
  name: string;
  year: number;
  place: string;
  description?: string;
}[] = [
  { name: "ADFOCS", year: 2025, place: "Saarbrücken, DE" },
  { name: "Algorithms ∩ ML PhD School", year: 2025, place: "Odense, DK" },
  {
    name: "ISAAC",
    year: 2025,
    place: "Taipei/Tainan, TW",
    description: "Gave a talk on OSD",
  },
  {
    name: "SWAT",
    year: 2026,
    place: "Copenhagen, DK",
    description: "Gave a talk on TSP",
  },
];

const projects = [
  {
    title: "Game Parlor",
    description: "Small browser games I built.",
    href: "/games",
  },
  {
    title: "More on GitHub",
    description: "Everything else lives here.",
    href: "https://github.com/licsth",
  },
];

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-14">
      <h2 className="mb-4 text-2xl font-bold">
        <span className="bg-gradient-to-t from-sea-300/60 from-35% to-transparent to-35% px-1 dark:from-sea-500/40">
          {title}
        </span>
      </h2>
      {children}
    </section>
  );
}

const linkClass =
  "font-medium text-sea-700 underline decoration-sea-300 decoration-2 underline-offset-4 transition hover:decoration-sea-600 dark:text-sea-300 dark:decoration-sea-700 dark:hover:decoration-sea-300";

const venueLinkClass =
  "text-sea-700 transition hover:text-sea-500 dark:text-sea-300 dark:hover:text-sea-200";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-800 dark:text-slate-200">
      {/* Intro split: text left, photo right */}
      <header className="flex flex-col-reverse items-center gap-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold tracking-tight">Linda Thelen</h1>
          <p className="mt-5 text-lg leading-relaxed">
            I&apos;m a PhD student in mathematics at TU Darmstadt in{" "}
            <a
              href="https://www2.mathematik.tu-darmstadt.de/~disser/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Yann Disser
            </a>
            &apos;s group, working on online optimization. When I&apos;m not
            doing math, I build small games and other things for the browser.
          </p>
          <div className="mt-6 flex gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-sea-500 px-4 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-sea-500 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* Photo */}
        <div className="shrink-0">
          <Image
            src="/linda-thelen.jpg"
            alt="Linda Thelen"
            width={192}
            height={192}
            priority
            className="h-48 w-48 rounded-full object-cover"
          />
        </div>
      </header>

      <Section title="Publications">
        <ul className="space-y-4">
          {publications.map((p) => {
            const titleHref = p.venues.find((v) => v.href)?.href;
            return (
              <li key={p.title}>
                <div className="flex flex-wrap items-center gap-2">
                  {titleHref ? (
                    <a
                      href={titleHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {p.title}
                    </a>
                  ) : (
                    <span className="font-medium">{p.title}</span>
                  )}
                  {p.topics.map((t) => (
                    <TopicTag key={t} topic={t} />
                  ))}
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400">
                  {p.authors}
                  {p.venues.map((v) => (
                    <Fragment key={v.name}>
                      {" · "}
                      {v.href ? (
                        <a
                          href={v.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={venueLinkClass}
                        >
                          {v.name}
                        </a>
                      ) : (
                        v.name
                      )}
                    </Fragment>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="We might have met at">
        <ul className="flex flex-wrap items-start gap-3">
          {events.map((e) => (
            <li
              key={e.name + e.year}
              className="rounded-xl border-l-4 border-sea-400 bg-sea-50 px-4 py-3 dark:border-sea-400 dark:bg-sea-800"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">
                  {e.name} &apos;{String(e.year).slice(-2)}
                </span>
                <span className="text-sm text-sea-600 dark:text-sea-300">
                  {e.place}
                </span>
              </div>
              {e.description && (
                <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                  {e.description}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Things I've built">
        <div className="grid gap-4 sm:grid-cols-3">
          {projects.map((p) => (
            <a
              key={p.title}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border-2 border-slate-200 p-4 transition hover:-translate-y-1 hover:border-sea-400 hover:shadow-[4px_4px_0_0] hover:shadow-sea-400 dark:border-slate-600"
            >
              <div className="font-bold group-hover:text-sea-600 dark:group-hover:text-sea-300">
                {p.title}{" "}
                <span className="inline-block transition group-hover:translate-x-1">
                  →
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {p.description}
              </p>
            </a>
          ))}
        </div>
      </Section>
    </main>
  );
}
