import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a conversation with FORMA Studio about a house, interior or building. Demonstration form: this concept site does not send or store messages.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="frame pt-36 pb-24 md:pt-44 lg:pt-52 lg:pb-36">
      <div className="grid-layout gap-y-14">
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <h1 className="type-display-l">Start a conversation</h1>
          <p className="mt-8 max-w-[38ch] type-lead text-ink/85">
            Tell us where the project is and what you hope to change. A few lines are enough to begin.
          </p>

          <div className="mt-14 space-y-10 lg:mt-20">
            <section aria-labelledby="contact-helpful">
              <h2 id="contact-helpful" className="mb-3 border-b border-rule pb-2 type-meta text-graphite">
                Helpful to include
              </h2>
              <ul className="space-y-1.5 type-small">
                <li>The address or region of the site</li>
                <li>Photographs or existing drawings, if you have them</li>
                <li>A rough budget and when you would like to start</li>
              </ul>
            </section>

            <section aria-labelledby="contact-direct">
              <h2 id="contact-direct" className="mb-3 border-b border-rule pb-2 type-meta text-graphite">
                Studio
              </h2>
              <p className="type-small">
                {site.cities.join(" and ")}
                <br />
                <a href={`mailto:${site.email}`} className="link-rule">
                  {site.email}
                </a>
              </p>
              <p className="mt-3 type-meta text-graphite">
                The address uses the reserved .example domain and does not receive mail.
              </p>
            </section>
          </div>
        </div>

        <section aria-label="Enquiry form" className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
