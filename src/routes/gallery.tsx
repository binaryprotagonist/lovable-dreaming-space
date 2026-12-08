import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, FinalCta } from "@/components/site";
import { images, gallery, galleryCategories } from "@/lib/site-data";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — MEHKAM LUXE" },
      {
        name: "description",
        content:
          "Moments in fragrance: weddings, corporate events, festivals and private celebrations by MEHKAM LUXE.",
      },
      { property: "og:title", content: "Moments in Fragrance — MEHKAM LUXE" },
      { property: "og:description", content: "A glimpse of the celebrations we have scented." },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const [active, setActive] = useState<(typeof galleryCategories)[number]>("All");
  const items = active === "All" ? gallery : gallery.filter((g) => g.cat === active);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments in Fragrance."
        subtitle="Creating unforgettable celebrations through the art of fragrance."
        image={images.hero}
      />
      <section className="jaali py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {galleryCategories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`border px-5 py-2 text-[0.7rem] uppercase tracking-[0.2em] transition ${active === c ? "border-royal bg-royal text-cream" : "border-gold/50 text-royal hover:bg-gold hover:text-charcoal"}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((g) => (
              <figure key={g.caption} className="group card-lift overflow-hidden bg-card">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={g.src}
                    alt={g.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="eyebrow">{g.cat}</p>
                  <p className="mt-2 font-display text-xl text-royal">{g.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
