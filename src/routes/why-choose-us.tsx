import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Cpu, CalendarHeart, Gem, Wrench, HeartHandshake } from "lucide-react";
import { PageHero, SectionTitle, FinalCta } from "@/components/site";
import { images } from "@/lib/site-data";

export const Route = createFileRoute("/why-choose-us")({
  head: () => ({
    meta: [
      { title: "Why Choose Us — MEHKAM LUXE" },
      {
        name: "description",
        content:
          "Premium fragrances, modern diffusion and event-focused planning for celebrations that linger in memory.",
      },
      { property: "og:title", content: "Why Choose MEHKAM LUXE" },
      {
        property: "og:description",
        content: "The art of atmosphere, planned around your celebration.",
      },
    ],
  }),
  component: WhyChooseUs,
});

const reasons = [
  {
    icon: Gem,
    title: "Premium Fragrance Selection",
    text: "Carefully selected fragrances for every mood, venue and occasion.",
  },
  {
    icon: Cpu,
    title: "Modern Fragrance Technology",
    text: "Discreet diffusion solutions that fill a space with elegance.",
  },
  {
    icon: CalendarHeart,
    title: "Event-Focused Solutions",
    text: "Planned around the rhythm and flow of your celebration.",
  },
  {
    icon: Sparkles,
    title: "Personalised Experiences",
    text: "A fragrance atmosphere shaped around your story.",
  },
  {
    icon: Wrench,
    title: "Seamless Setup",
    text: "Our team installs and prepares everything before guests arrive.",
  },
  {
    icon: HeartHandshake,
    title: "Thoughtful Guidance",
    text: "We help you choose a signature scent that suits the occasion.",
  },
];

function WhyChooseUs() {
  return (
    <>
      <PageHero
        eyebrow="Why MEHKAM LUXE"
        title="The Art of Atmosphere."
        subtitle="Every occasion has its own identity. Its fragrance should be just as special."
        image={images.hero}
      />
      <section className="jaali py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Our Promise" title="Why Choose Us" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="arch border border-gold/50 bg-card px-8 pb-12 pt-16 text-center"
              >
                <div className="mx-auto grid size-16 place-items-center rounded-full border border-gold text-gold">
                  <r.icon className="size-6" strokeWidth={1.2} />
                </div>
                <h3 className="mt-6 text-3xl text-royal">{r.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
