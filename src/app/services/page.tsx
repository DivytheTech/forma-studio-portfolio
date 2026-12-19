import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/motion/Reveal";
import { processSteps, services } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Residential architecture, interior design, commercial spaces and architectural consultation, with a clear six-stage process from first conversation to completion.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Services">
        <p>
          Four ways to work with us, from a single site visit to a building designed and delivered from start to
          finish.
        </p>
      </PageIntro>

      <nav aria-label="Services on this page" className="frame pb-10">
        <ul className="flex flex-wrap gap-x-8 gap-y-2 border-t border-rule pt-4 type-small">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="link-draw">
                {s.name}
              </a>
            </li>
          ))}
          <li>
            <a href="#process" className="link-draw">
              Process
            </a>
          </li>
        </ul>
      </nav>

      <div className="frame pb-24 lg:pb-36">
        {services.map((service) => (
          <section
            key={service.id}
            id={service.id}
            aria-labelledby={`${service.id}-title`}
            className="scroll-mt-24 border-t border-ink py-12 lg:py-20"
          >
            <div className="grid-layout gap-y-8">
              <h2 id={`${service.id}-title`} className="col-span-4 type-display-m md:col-span-8 lg:col-span-5">
                {service.name}
              </h2>
              <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
                <p className="type-lead">{service.summary}</p>
                <p className="mt-6 max-w-[60ch] type-body text-ink/85">{service.description}</p>
                <div className="mt-10 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="mb-3 border-b border-rule pb-2 type-meta text-graphite">Typical projects</h3>
                    <ul className="space-y-1.5 type-small">
                      {service.scope.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-3 border-b border-rule pb-2 type-meta text-graphite">What you receive</h3>
                    <ul className="space-y-1.5 type-small">
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Process: a genuine sequence, so the steps are numbered */}
      <section id="process" aria-labelledby="process-title" className="on-dark scroll-mt-16 bg-ink text-paper">
        <div className="frame section-space">
          <div className="grid-layout mb-14 gap-y-6 lg:mb-24">
            <h2 id="process-title" className="col-span-4 type-display-l md:col-span-8 lg:col-span-6">
              Process
            </h2>
            <p className="col-span-4 type-lead text-paper/80 md:col-span-6 lg:col-span-5 lg:col-start-8 lg:mt-4">
              Every commission follows the same six stages. Durations are typical for a house or a large interior and
              vary with the project.
            </p>
          </div>

          <ol className="grid gap-x-6 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, i) => (
              <Reveal as="li" key={step.name} delay={(i % 3) * 0.06} className="border-t border-paper/25 pt-5 pb-12">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="type-display-s text-oxide-light tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="type-meta text-paper/60">{step.duration}</span>
                </div>
                <h3 className="mt-6 type-display-s">{step.name}</h3>
                <p className="mt-3 max-w-[42ch] type-body text-paper/75">{step.body}</p>
              </Reveal>
            ))}
          </ol>

          <div className="mt-10 flex flex-col items-start gap-6 border-t border-paper/25 pt-10 md:flex-row md:items-center md:justify-between">
            <p className="max-w-[44ch] type-lead">Ready to talk about a project, or not sure where to start?</p>
            <Link
              href="/contact"
              className="inline-flex h-12 shrink-0 items-center bg-paper px-7 type-small font-[500] text-ink transition-colors duration-300 hover:bg-oxide-light"
            >
              Start an enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
