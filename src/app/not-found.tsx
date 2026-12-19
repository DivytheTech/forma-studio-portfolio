import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for does not exist on the FORMA Studio website.",
};

export default function NotFound() {
  return (
    <div className="frame pt-36 pb-24 md:pt-44 lg:pt-52 lg:pb-36">
      <div className="grid-layout gap-y-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-7">
          <p className="type-small text-graphite">Error 404</p>
          <h1 className="mt-6 type-display-l">This page is not on the drawings</h1>
          <p className="mt-8 max-w-[44ch] type-lead text-ink/85">
            The address may be mistyped, or the page may have moved. These are good places to continue.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/"
              className="inline-flex h-12 items-center bg-ink px-7 type-small font-[500] text-paper transition-colors duration-300 hover:bg-oxide"
            >
              Go to the home page
            </Link>
            <Link
              href="/projects"
              className="inline-flex h-12 items-center border border-ink px-7 type-small font-[500] transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              Browse projects
            </Link>
          </div>
        </div>

        {/* A plan-like drawing of an empty room with a missing door */}
        <div className="col-span-4 md:col-span-5 lg:col-span-4 lg:col-start-9 lg:self-end">
          <svg viewBox="0 0 240 200" role="img" aria-label="Line drawing of an empty room with no door" className="w-full text-ink">
            <rect x="10" y="10" width="220" height="180" fill="none" stroke="currentColor" strokeWidth="6" />
            <rect x="96" y="184" width="48" height="12" fill="var(--color-paper)" />
            <path d="M96 190 A48 48 0 0 1 144 142" fill="none" stroke="var(--color-concrete)" strokeWidth="1.25" strokeDasharray="4 4" />
            <line x1="144" y1="190" x2="144" y2="142" stroke="var(--color-concrete)" strokeWidth="1.25" strokeDasharray="4 4" />
            <text x="120" y="104" textAnchor="middle" fontSize="13" fill="var(--color-graphite)" fontFamily="inherit">
              404
            </text>
          </svg>
          <ul className="mt-8 border-t border-rule type-small">
            {projects.slice(0, 3).map((p) => (
              <li key={p.slug} className="border-b border-rule">
                <Link href={`/projects/${p.slug}`} className="flex justify-between gap-4 py-3 link-draw">
                  <span>{p.name}</span>
                  <span className="text-graphite">{p.year}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
