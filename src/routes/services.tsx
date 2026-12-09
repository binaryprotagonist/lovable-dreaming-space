import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero, SectionTitle, FinalCta } from "@/components/site";
import { images, services, occasions } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — MEHKAM LUXE" },
      {
        name: "description",
        content:
          "Signature scent creation, event scenting, ambient scenting for spaces, and diffusion installation and care.",
      },
      { property: "og:title", content: "Our Services — MEHKAM LUXE" },
      {
        property: "og:description",
        content: "Signature scent, event scenting, ambient scenting and diffusion care.",
      },
    ],
  }),
  component: Services,
});

const steps = [
  ["Consultation", "We listen to your vision, venue and guest experience."],
  ["Fragrance Selection", "We guide you through fragrance families to find your signature."],
  ["Planning", "We plan where and how fragrance flows through each space."],
  ["Installation and Care", "We set up before guests arrive and keep the experience consistent."],
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Fragrance, designed and managed for you."
        subtitle="Four services, one standard: a scent experience that feels effortless to everyone who walks in."
        image={images.hero}
      />

      {/* Quick index */}
      <nav aria-label="Services" className="border-b bg-ivory">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-3 px-6 py-5 text-[0.68rem] uppercase tracking-[0.22em] text-royal/70">
          {services.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} className="hover:text-gold">
              <span className="text-gold">0{i + 1}</span> {s.title}
            </a>
          ))}
        </div>
      </nav>

      <section className="py-12">
        {services.map((s, i) => (
          <article
            key={s.id}
            id={s.id}
            className="mx-auto grid max-w-7xl scroll-mt-28 gap-10 border-b px-6 py-20 last:border-b-0 md:grid-cols-12"
          >
            <div className="md:col-span-5">
              <p className="font-display text-7xl font-light leading-none text-gold/70">0{i + 1}</p>
              <h2 className="mt-6 text-4xl font-light text-royal md:text-5xl">{s.title}</h2>
            </div>
            <div className="md:col-span-6 md:col-start-7 md:pt-4">
              <p className="text-lg font-light leading-relaxed text-royal/90">{s.short}</p>
              <p className="mt-5 leading-relaxed text-muted-foreground">{s.text}</p>
              <ul className="mt-8 border-t">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-4 border-b py-3.5 text-sm">
                    <span className="size-1.5 rotate-45 bg-gold" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                search={{ service: s.title }}
                className="link-arrow mt-10 text-royal"
              >
                Enquire About This <ArrowRight className="size-3.5" strokeWidth={1.4} />
              </Link>
            </div>
          </article>
        ))}
      </section>

      {/* Occasions for event scenting */}
      <section className="bg-ivory py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Event Scenting" title="Occasions we scent" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {occasions.map((o) => (
              <Link
                key={o.id}
                to="/contact"
                search={{ service: o.title }}
                className="group block bg-cream"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={o.image}
                    alt={o.title}
                    loading="lazy"
                    className="img-zoom h-full w-full object-cover group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl text-royal">{o.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{o.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-espresso py-24 text-cream">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Our Approach" title="From vision to atmosphere" light />
          <ol className="grid gap-10 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t border-cream/20 pt-6">
                <p className="font-display text-4xl font-light text-gold-soft">0{i + 1}</p>
                <h3 className="mt-4 text-2xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/65">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <FinalCta title="Tell us about your space or celebration." />
    </>
  );
}
