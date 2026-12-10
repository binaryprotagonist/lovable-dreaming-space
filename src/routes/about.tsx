import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero, FinalCta } from "@/components/site";
import { images } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — MEHKAM LUXE" },
      {
        name: "description",
        content:
          "The story behind MEHKAM LUXE, a luxury scent house creating signature fragrance experiences for spaces and celebrations.",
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

const values = [
  [
    "Our Vision",
    "To make fragrance an essential part of memorable spaces and extraordinary celebrations.",
  ],
  [
    "Our Mission",
    "To bring together premium fragrances, modern diffusion solutions and personalised service.",
  ],
  [
    "Our Philosophy",
    "Every space and occasion has its own identity. Its fragrance should be just as distinctive.",
  ],
];

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="The story behind MEHKAM LUXE." image={images.hero} />

      <section className="py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow mb-5">Our Story</p>
            <h2 className="text-3xl md:text-[2.6rem]">Fragrance as an emotion.</h2>
          </div>
          <div className="space-y-6 font-accent text-2xl font-medium leading-snug text-royal/90 md:col-span-7 md:col-start-6">
            <p>
              MEHKAM LUXE is a luxury scent house dedicated to transforming spaces and special
              occasions through the art of fragrance.
            </p>
            <p>
              We believe fragrance is more than an aroma. It is an emotion, an experience and a
              beautiful way to create lasting memories.
            </p>
            <p>
              From hospitality and corporate spaces to grand weddings and intimate celebrations, our
              aim is to bring elegance and a distinctive atmosphere to every setting.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-blush py-24">
        <div className="mx-auto grid max-w-7xl gap-px bg-border px-0 md:grid-cols-3">
          {values.map(([t, d], i) => (
            <div key={t} className="bg-blush p-10 md:p-12">
              <p className="font-display text-lg text-mauve">0{i + 1}</p>
              <h3 className="mt-6 text-2xl">{t}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <div className="relative min-h-[22rem] overflow-hidden md:min-h-[30rem]">
          <img
            src={images.homeHero}
            alt="Floral mandap in front of a palace at dusk"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-left"
          />
        </div>
        <div className="flex flex-col items-start justify-center smoke-wash px-6 py-20 md:px-16 lg:px-24">
          <p className="eyebrow mb-5">What We Offer</p>
          <h2 className="text-3xl md:text-[2.6rem]">An atmosphere people remember.</h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            Signature scent creation, event scenting, ambient scenting for spaces, and the diffusion
            and care that keeps it all consistent.
          </p>
          <Link to="/services" className="link-arrow mt-10 text-royal">
            Explore Our Services <ArrowRight className="size-3.5" strokeWidth={1.4} />
          </Link>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
