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
          "Premium fragrances, modern diffusion and end-to-end care for spaces and celebrations that linger in memory.",
      },
      { property: "og:title", content: "Why Choose MEHKAM LUXE" },
      {
        property: "og:description",
        content: "The art of atmosphere, planned around your space or celebration.",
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
    title: "Modern Diffusion Technology",
    text: "Discreet diffusion solutions that fill a space with elegance.",
  },
  {
    icon: CalendarHeart,
    title: "Planned Around You",
    text: "Scenting planned around the rhythm of your space or celebration.",
  },
  {
    icon: Sparkles,
    title: "Personalised Experiences",
    text: "A fragrance atmosphere shaped around your brand or story.",
  },
  {
    icon: Wrench,
    title: "Seamless Setup",
    text: "Our team installs and prepares everything before guests arrive.",
  },
  {
    icon: HeartHandshake,
    title: "Thoughtful Guidance",
    text: "We help you choose a signature scent that suits the setting.",
  },
];

function WhyChooseUs() {
  return (
    <>
      <PageHero
        eyebrow="Why MEHKAM LUXE"
        title="The art of atmosphere."
        subtitle="Every space and occasion has its own identity. Its fragrance should be just as distinctive."
        image={images.hero}
      />
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Our Promise" title="Why choose us" />
          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="bg-cream p-10">
                <r.icon className="size-6 text-gold" strokeWidth={1.1} />
                <h3 className="mt-8 text-2xl text-royal md:text-3xl">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
