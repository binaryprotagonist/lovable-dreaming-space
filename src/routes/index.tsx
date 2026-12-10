import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionTitle, FinalCta } from "@/components/site";
import { images, services, occasions, spaces, HERO_VIDEO } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MEHKAM LUXE — Fragrance That Celebrates Moments" },
      {
        name: "description",
        content:
          "MEHKAM LUXE creates signature scents and fragrance experiences for hotels, offices, retail spaces, weddings and events.",
      },
      { property: "og:title", content: "MEHKAM LUXE — The Royal Art of Fragrance" },
      {
        property: "og:description",
        content: "Signature scent creation, ambient scenting and event fragrance experiences.",
      },
    ],
  }),
  component: Home,
});

const pillars = [
  {
    title: "Composed, not chosen",
    text: "Every fragrance is selected or created for the space and the people in it, never pulled off a shelf.",
  },
  {
    title: "Discreet by design",
    text: "Modern diffusion that guests notice as atmosphere, not as equipment or an overpowering scent.",
  },
  {
    title: "Managed end to end",
    text: "From consultation and installation to refills and fine-tuning, our team looks after the details.",
  },
];

const steps = [
  ["Consultation", "We learn about your brand, venue and the experience you want guests to feel."],
  ["Scent Selection", "We guide you through fragrance families to a scent that fits."],
  ["Planning", "We map where and how fragrance flows through each space."],
  ["Installation & Care", "We set everything up before guests arrive and keep it performing."],
];

function Home() {
  return (
    <>
      {/* Hero: full-width media (video when HERO_VIDEO is set, otherwise the photo) at full
          opacity; a soft wine gradient sits only behind the text on the left. */}
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-espresso">
        {HERO_VIDEO ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={HERO_VIDEO}
            poster={images.hero}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          />
        ) : (
          <img
            src={images.hero}
            alt="Palace courtyard and colonnade at dusk"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-espresso/70 via-espresso/30 to-transparent md:w-3/4" />
        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 text-cream animate-rise [text-shadow:0_2px_18px_rgb(30_10_20/45%)]">
          <p className="eyebrow mb-6 !text-gold-soft">Luxury Scent House · India</p>
          <h1 className="max-w-3xl text-[2.4rem] leading-[1.1] !text-cream sm:text-5xl lg:text-[4rem]">
            Fragrance that celebrates{" "}
            <em className="font-accent text-[1.12em] font-semibold normal-case text-gold-soft">
              every moment.
            </em>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-cream/90">
            Signature scent creation, ambient scenting and fragrance experiences for weddings,
            events and spaces, designed and managed by MEHKAM LUXE.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 [text-shadow:none]">
            <Link to="/services" className="btn-royal">
              Explore Our Services
            </Link>
            <Link to="/contact" className="btn-gold-outline text-cream">
              Book a Consultation
            </Link>
          </div>
          <ul className="mt-16 flex max-w-3xl flex-wrap gap-x-6 gap-y-2 border-t border-cream/25 pt-6 font-display text-[0.7rem] font-semibold tracking-[0.2em] text-cream/85">
            {spaces.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we do: numbered service list */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="eyebrow mb-5">What We Do</p>
              <h2 className="text-3xl md:text-[2.6rem]">Four ways we bring fragrance to life.</h2>
              <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
                From a signature scent for your brand to a fully scented celebration, every service
                is planned, installed and looked after by our team.
              </p>
            </div>
            <ol className="border-t md:col-span-8">
              {services.map((s, i) => (
                <li key={s.id} className="border-b">
                  <Link
                    to="/services"
                    hash={s.id}
                    className="group grid grid-cols-[3rem_1fr_auto] items-start gap-4 py-8 sm:grid-cols-[4rem_1fr_1fr_auto] sm:gap-8"
                  >
                    <span className="pt-1.5 font-display text-lg text-mauve">0{i + 1}</span>
                    <h3 className="text-xl transition-colors group-hover:text-gold md:text-2xl">
                      {s.title}
                    </h3>
                    <p className="col-span-3 col-start-2 text-sm leading-relaxed text-muted-foreground sm:col-span-1 sm:col-start-auto sm:pt-1.5">
                      {s.short}
                    </p>
                    <ArrowUpRight
                      className="row-start-1 col-start-3 mt-2 size-5 text-royal/50 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold sm:col-start-4"
                      strokeWidth={1.2}
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Philosophy split */}
      <section className="grid bg-blush md:grid-cols-2">
        <div className="relative min-h-[22rem] overflow-hidden md:min-h-[34rem]">
          <img
            src={images.homeHero}
            alt="Floral mandap in front of a palace at dusk"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-left"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-20 md:px-16 lg:px-24">
          <p className="eyebrow mb-5">The Essence of MEHKAM LUXE</p>
          <h2 className="text-3xl md:text-[2.6rem]">
            Fragrance is the detail guests remember longest.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            We bring together carefully selected fragrances and modern diffusion solutions, so a
            hotel lobby, a boardroom or a wedding carries a scent as memorable as the space itself.
          </p>
          <Link to="/about" className="link-arrow mt-10 self-start text-royal">
            Our Story <ArrowRight className="size-3.5" strokeWidth={1.4} />
          </Link>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Why MEHKAM LUXE" title="The art of atmosphere" />
          <div className="grid gap-px bg-border md:grid-cols-3">
            {pillars.map((p, i) => (
              <div key={p.title} className="bg-cream p-10">
                <p className="font-display text-lg text-mauve">0{i + 1}</p>
                <h3 className="mt-6 text-2xl">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/why-choose-us" className="link-arrow text-royal">
              Why Choose Us <ArrowRight className="size-3.5" strokeWidth={1.4} />
            </Link>
          </div>
        </div>
      </section>

      {/* Occasions */}
      <section className="bg-blush py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Event Scenting" title="Occasions we scent" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {occasions.map((o) => (
              <Link
                key={o.id}
                to="/contact"
                search={{ service: o.title }}
                className="group block rounded-t-full bg-cream p-3 shadow-[0_20px_40px_-30px_rgba(107,39,55,0.5)]"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-t-full">
                  <img
                    src={o.image}
                    alt={o.title}
                    loading="lazy"
                    className="img-zoom h-full w-full object-cover group-hover:scale-105"
                  />
                </div>
                <div className="px-3 pt-5 pb-4 text-center">
                  <h3 className="text-xl">{o.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{o.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="How It Works" title="From vision to atmosphere" />
          <ol className="grid gap-10 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t pt-6">
                <p className="font-display text-3xl text-mauve">0{i + 1}</p>
                <h3 className="mt-4 text-xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
