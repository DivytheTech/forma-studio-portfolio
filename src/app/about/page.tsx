import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui/PageIntro";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { principles, site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "FORMA's philosophy and way of working: design that starts on site, daylight before fittings, few honest materials and buildings that can adapt. A fictional concept studio.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro title={<>A small studio for careful buildings</>}>
        <p>
          FORMA works on houses, interiors and public buildings in {site.cities[0]}, {site.cities[1]} and wherever a
          project takes us. We are architects and interior designers who prefer fewer projects, done thoroughly.
        </p>
      </PageIntro>

      {/* Philosophy */}
      <section aria-labelledby="philosophy" className="frame pb-24 lg:pb-40">
        <div className="grid-layout gap-y-12">
          <ImageReveal className="col-span-4 md:col-span-4 lg:col-span-5">
            <Photo name="studio-corridor" ratio="4/5" sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 92vw" />
          </ImageReveal>
          <div className="col-span-4 md:col-span-4 md:self-end lg:col-span-5 lg:col-start-7">
            <h2 id="philosophy" className="mb-6 type-display-m">
              Philosophy
            </h2>
            <div className="space-y-5 type-body text-ink/85">
              <p>
                We think a building should be judged twenty years after it is finished, not on the day it is
                photographed. That changes the questions we ask: how will this age, who can repair it, what happens
                when the people inside need something different?
              </p>
              <p>
                It also changes what we design. Our buildings tend to be simple in plan and generous in section, built
                from a short list of materials that are left honest and visible. We put effort into the parts people
                touch and the light they live in, and very little into decoration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section aria-labelledby="approach" className="on-dark bg-ink text-paper">
        <div className="frame section-space">
          <div className="grid-layout gap-y-10">
            <h2 id="approach" className="col-span-4 type-display-m md:col-span-3 lg:col-span-4">
              Approach
            </h2>
            <div className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-6">
              <Reveal>
                <p className="type-lead">
                  We work by drawing and by making. Most of our design decisions are tested in physical models, at
                  1:50 for the whole building and 1:1 for the details that matter.
                </p>
              </Reveal>
              <div className="mt-10 grid gap-6 type-body text-paper/80 md:grid-cols-2 md:gap-10">
                <p>
                  We spend time on site before we draw, and we go back often during construction. A good builder
                  improves a design; we listen to them and change our drawings when they are right.
                </p>
                <p>
                  We give clients straight answers about cost and time. If a project does not need an architect, or
                  needs a different one, we say so at the first meeting.
                </p>
              </div>
            </div>
          </div>
          <ImageReveal className="mt-20 lg:mt-32">
            <Photo name="studio-vault" ratio="21/9" sizes="(min-width: 1920px) 1780px, 92vw" className="max-md:aspect-[4/3]!" />
          </ImageReveal>
        </div>
      </section>

      {/* Principles */}
      <section aria-labelledby="principles" className="frame section-space">
        <h2 id="principles" className="mb-12 type-display-m lg:mb-20">
          Design principles
        </h2>
        <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle) => (
            <li key={principle.name} className="border-t border-ink pt-5">
              <h3 className="type-display-s">{principle.name}</h3>
              <p className="mt-4 type-body text-graphite">{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Honesty note */}
      <section aria-labelledby="about-site" className="frame pb-24 lg:pb-36">
        <div className="grid-layout gap-y-6 border-t border-rule pt-8">
          <h2 id="about-site" className="col-span-4 type-small text-graphite md:col-span-2 lg:col-span-3">
            About this website
          </h2>
          <div className="col-span-4 max-w-[60ch] type-body md:col-span-6 lg:col-span-6">
            <p>
              FORMA Studio does not exist. It is an independent concept project created by {site.builtBy} to
              demonstrate art direction, interface design and front-end engineering. The projects, people and figures
              described here are fictional. All architectural photography is illustrative: licensed images of real
              buildings by other architects, used as stand-ins. They are not FORMA designs.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 type-small">
              <Link href="/credits" className="link-rule">
                Photo credits and licences
              </Link>
              <Link href="/services" className="link-rule">
                Services and process
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
