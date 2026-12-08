import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, FinalCta } from "@/components/site";
import { images, products } from "@/lib/site-data";

export const Route = createFileRoute("/products/")({
  head: () => ({ meta: [
    { title: "Our Products — MEHKAM LUXE" },
    { name: "description", content: "Automatic fragrance spray systems, diffusers, fragrance oils and accessories." },
    { property: "og:title", content: "Discover Our Fragrance Solutions" },
    { property: "og:description", content: "An enquiry-based catalogue of premium fragrance equipment and oils." },
  ] }),
  component: Products,
});

function Products() {
  return (
    <>
      <PageHero eyebrow="Our Products" title="Discover Our Fragrance Solutions." image={images.diffuser} />
      <section className="jaali py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article key={p.slug} className="card-lift flex flex-col bg-card">
              <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full object-cover" />
              <div className="flex flex-1 flex-col p-7">
                <p className="eyebrow">{p.category}</p>
                <h2 className="mt-3 text-3xl text-royal">{p.name}</h2>
                <p className="mt-3 text-sm text-muted-foreground">{p.description}</p>
                <p className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">Suitable for: {p.applications.join(" · ")}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <Link to="/products/$slug" params={{ slug: p.slug }} className="btn-gold-outline text-royal">Details</Link>
                  <Link to="/contact" search={{ service: p.name }} className="btn-royal">Enquire for Pricing</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
