import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle, FinalCta } from "@/components/site";
import { images, services } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — MEHKAM LUXE" },
      {
        name: "description",
        content:
          "Fragrance experiences for weddings, corporate events, festivals and private parties.",
      },
      { property: "og:title", content: "Fragrance Experiences for Every Occasion" },
      {
        property: "og:description",
        content: "Weddings, corporate events, festivals and private parties by MEHKAM LUXE.",
      },
    ],
  }),
  component: Services,
});

const steps = [
  ["How It Works", "We listen to your vision, venue and guest experience."],
  ["Fragrance Selection", "We guide you through fragrance families to find your signature."],
  ["Event Planning", "We plan where and how fragrance flows through each space."],
  ["Installation and Setup", "Our team sets up the fragrance experience before guests arrive."],
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Fragrance Experiences for Every Occasion."
        image={images.hero}
      />
      <section className="py-20">
        {services.map((s, i) => (
          <div
            key={s.id}
            id={s.id}
            className="mx-auto grid max-w-6xl scroll-mt-28 items-center gap-12 px-6 py-14 md:grid-cols-2"
          >
            <div className={`arch-frame mx-auto w-full max-w-sm ${i % 2 ? "md:order-2" : ""}`}>
              <img
                src={s.image}
                alt={s.title}
                loading="lazy"
                className="arch aspect-[4/5] w-full object-cover"
              />
            </div>
            <div>
              <p className="eyebrow mb-3">Service 0{i + 1}</p>
              <h2 className="text-4xl text-royal md:text-5xl">{s.title}</h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">{s.text}</p>
              <Link to="/contact" search={{ service: s.title }} className="btn-royal mt-8">
                Enquire About This
              </Link>
            </div>
          </div>
        ))}
      </section>
      <section className="jaali-dark py-24 text-cream">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Our Approach" title="From Vision to Atmosphere" light />
          <div className="grid gap-8 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <div key={t} className="border-t border-gold pt-6">
                <p className="font-display text-5xl text-gold">0{i + 1}</p>
                <h3 className="mt-3 text-2xl">{t}</h3>
                <p className="mt-2 text-sm text-ivory/75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCta title="Request a Consultation" cta="Book a Consultation" />
    </>
  );
}
