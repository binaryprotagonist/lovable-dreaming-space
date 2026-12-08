import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle, FinalCta } from "@/components/site";
import { images } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — MEHKAM LUXE" },
      {
        name: "description",
        content:
          "The story behind MEHKAM LUXE, a luxury fragrance experience brand transforming celebrations.",
      },
      { property: "og:title", content: "The Story Behind MEHKAM LUXE" },
      {
        property: "og:description",
        content: "Fragrance is more than an aroma. It is an emotion and a lasting memory.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="The Story Behind MEHKAM LUXE" image={images.hero} />
      <section className="jaali py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <SectionTitle eyebrow="Our Story" title="Fragrance as an Emotion" />
          <div className="space-y-6 font-display text-2xl leading-relaxed text-royal/90">
            <p>
              MEHKAM LUXE is a luxury fragrance experience brand dedicated to transforming
              celebrations and special occasions through the art of fragrance.
            </p>
            <p>
              We believe fragrance is more than an aroma. It is an emotion, an experience and a
              beautiful way to create lasting memories.
            </p>
            <p>
              From grand weddings to intimate celebrations and corporate gatherings, our aim is to
              bring elegance and a distinctive fragrance atmosphere to every occasion.
            </p>
          </div>
        </div>
      </section>
      <section className="py-28">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3">
          {[
            [
              "Our Vision",
              "To make fragrance an essential part of extraordinary celebrations and memorable spaces.",
            ],
            [
              "Our Mission",
              "To bring together premium fragrances, modern diffusion solutions and personalised experiences.",
            ],
            [
              "Our Philosophy",
              "Every occasion has its own identity. We believe its fragrance should be just as special.",
            ],
          ].map(([t, d]) => (
            <div
              key={t}
              className="arch border border-gold/50 bg-card px-8 pb-12 pt-20 text-center"
            >
              <h3 className="text-3xl text-royal">{t}</h3>
              <p className="mt-4 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="grid md:grid-cols-2">
        <img
          src={images.festival}
          alt="Festive celebration"
          loading="lazy"
          className="h-96 w-full object-cover md:h-[32rem]"
        />
        <div className="flex flex-col items-start justify-center bg-ivory p-12 md:p-20">
          <p className="eyebrow mb-4">Begin Your Story</p>
          <h2 className="text-4xl text-royal md:text-5xl">
            An atmosphere your guests will remember.
          </h2>
          <Link to="/contact" className="btn-royal mt-8">
            Enquire Now
          </Link>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
