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
        title="Moments in fragrance."
        subtitle="Creating unforgettable celebrations through the art of fragrance."
        image={images.hero}
      />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {galleryCategories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`border-b pb-1.5 text-[0.68rem] uppercase tracking-[0.22em] transition ${active === c ? "border-gold text-royal" : "border-transparent text-royal/55 hover:text-royal"}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((g) => (
              <figure key={g.caption} className="group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={g.src}
                    alt={g.caption}
                    loading="lazy"
                    className="img-zoom h-full w-full object-cover group-hover:scale-105"
                  />
                </div>
                <figcaption className="pt-5">
                  <p className="eyebrow">{g.cat}</p>
                  <p className="mt-2 font-display text-2xl text-royal">{g.caption}</p>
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
