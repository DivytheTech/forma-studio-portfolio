import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Reveal, ImageReveal } from "@/components/motion/Reveal";
import { Photo } from "@/components/ui/Photo";
import { services, site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const homeDescription =
  "FORMA is an architecture and interior studio designing houses, interiors and public buildings around site, daylight and durable materials. A fictional concept project by DivytheTech.";

export const metadata: Metadata = {
  ...pageMetadata({ title: "Architecture and interiors", description: homeDescription, path: "/" }),
  title: { absolute: "FORMA Studio — Architecture and interiors" },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Studio introduction */}
      <section aria-labelledby="intro-title" className="section-space">
        <div className="frame grid-layout gap-y-8">
          <h2 id="intro-title" className="col-span-4 type-small text-graphite md:col-span-2 lg:col-span-3 lg:pt-3">
            The studio
          </h2>
          <Reveal className="col-span-4 md:col-span-6 lg:col-span-8">
            <p className="type-lead">
              We are architects and interior designers working on houses, apartments and public buildings. Every
              project starts on site, with the light, the ground and the people who will use it, and ends with the
              details they touch every day.
            </p>
            <div className="mt-10 grid gap-6 type-body text-graphite md:grid-cols-2 md:gap-10">
              <p>
                We keep the studio small on purpose. The architect you meet at the first site visit is the one who
                draws your building and walks it with the builder.
              </p>
              <p>
                Much of our work reuses what already exists: a building, a structure, the materials on site. It is
                usually the quieter, cheaper and more lasting choice.
              </p>
            </div>
            <Link href="/about" className="mt-10 inline-block type-small link-rule">
              About the studio
            </Link>
          </Reveal>
        </div>
      </section>

      <FeaturedProjects />

      {/* Philosophy and services */}
      <section aria-labelledby="philosophy-title" className="on-dark bg-ink text-paper">
        <div className="frame section-space">
          <div className="grid-layout gap-y-12">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2 id="philosophy-title" className="mb-8 type-small text-paper/60">
                How we think
              </h2>
              <Reveal>
                <p className="type-display-m">
                  We would rather remove a wall than add a feature. Most rooms improve when there is less in the way of
                  light and use.
                </p>
              </Reveal>
            </div>
            <ImageReveal className="col-span-3 col-start-2 md:col-span-3 md:col-start-6 lg:col-span-3 lg:col-start-10">
              <Photo name="studio-light" ratio="3/4" sizes="(min-width: 1024px) 22vw, (min-width: 768px) 36vw, 70vw" />
            </ImageReveal>
          </div>

          <div className="mt-20 lg:mt-32">
            <div className="flex items-end justify-between gap-6 border-b border-paper/20 pb-5">
              <h3 className="type-display-s">What we do</h3>
              <Link href="/services" className="shrink-0 type-small link-rule">
                Services and process
              </Link>
            </div>
            <ul>
              {services.map((service) => (
                <li key={service.id} className="border-b border-paper/20">
                  <Link
                    href={`/services#${service.id}`}
                    className="group grid-layout items-baseline gap-y-2 py-6 transition-colors duration-500 hover:text-oxide-light lg:py-8"
                  >
                    <span className="col-span-4 type-display-s transition-transform duration-500 ease-[var(--ease-arch)] group-hover:translate-x-2 md:col-span-4 lg:col-span-5">
                      {service.name}
                    </span>
                    <span className="col-span-4 type-body text-paper/70 md:col-span-4 lg:col-span-6 lg:col-start-7">
                      {service.summary}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section aria-labelledby="contact-title" className="section-space">
        <div className="frame grid-layout gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <h2 id="contact-title" className="type-display-l">
              Tell us about
              <br />
              your site
            </h2>
          </div>
          <Reveal className="col-span-4 md:col-span-5 lg:col-span-4 lg:self-end">
            <p className="type-body text-graphite">
              A plot, an apartment, a building that has outlived its use. Send us a few lines and some photographs and
              we will tell you honestly whether and how we can help.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center bg-ink px-7 type-small font-[500] text-paper transition-colors duration-300 hover:bg-oxide"
              >
                Start an enquiry
              </Link>
              <a href={`mailto:${site.email}`} className="type-small link-rule">
                {site.email}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
