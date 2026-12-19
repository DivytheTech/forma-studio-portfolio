import Link from "next/link";
import { navigation, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="on-dark overflow-hidden bg-ink text-paper">
      <div className="frame pt-20 lg:pt-28">
        <div className="grid-layout gap-y-12">
          <p className="col-span-4 max-w-[26ch] type-display-s md:col-span-8 lg:col-span-4">
            Architecture and interiors for people who plan to stay.
          </p>

          <nav aria-label="Footer" className="col-span-2 md:col-span-2 lg:col-start-6">
            <h2 className="mb-4 type-meta text-paper/55">Pages</h2>
            <ul className="space-y-2 type-small">
              {[{ href: "/", label: "Home" }, ...navigation, { href: "/credits", label: "Photo credits" }].map(
                (item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-draw">
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-3 lg:col-span-3 lg:col-start-8">
            <h2 className="mb-4 type-meta text-paper/55">Studio</h2>
            <p className="type-small">
              Studios in {site.cities[0]}
              <br />
              and {site.cities[1]}
            </p>
            <a href={`mailto:${site.email}`} className="mt-2 inline-block break-all type-small link-draw">
              {site.email}
            </a>
          </div>

          <div className="col-span-4 md:col-span-3 lg:col-span-2 lg:col-start-11">
            <h2 className="mb-4 type-meta text-paper/55">About this site</h2>
            <p className="type-small text-paper/75">
              FORMA Studio is a fictional practice. This website is an independent concept project designed and
              built by {site.builtBy}.
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-paper/15 pt-5 type-meta text-paper/55 sm:flex-row sm:justify-between lg:mt-28">
          <p>
            © {site.year} {site.builtBy}. Concept project, not a real studio.
          </p>
          <p>
            Illustrative photography from Unsplash.{" "}
            <Link href="/credits" className="text-paper/80 link-rule">
              See credits
            </Link>
          </p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="frame mt-8 -mb-[0.06em] select-none text-[min(33.6vw,650px)] leading-[0.76] font-[600] tracking-[-0.045em] whitespace-nowrap text-paper/[0.07] [font-stretch:75%]"
      >
        FORMA
      </p>
    </footer>
  );
}
