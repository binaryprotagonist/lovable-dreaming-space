import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { products } from "@/lib/site-data";
import { Ornament } from "@/components/site";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({ meta: loaderData ? [
    { title: `${loaderData.product.name} — MEHKAM LUXE` },
    { name: "description", content: loaderData.product.description },
    { property: "og:title", content: loaderData.product.name },
    { property: "og:description", content: loaderData.product.description },
  ] : [{ title: "Product not found — MEHKAM LUXE" }, { name: "robots", content: "noindex" }] }),
  notFoundComponent: () => <div className="py-40 text-center"><h1 className="text-4xl text-royal">Product not found</h1><Link to="/products" className="btn-royal mt-8">All Products</Link></div>,
  component: ProductDetail,
});

function ProductDetail() {
  const { product: p } = Route.useLoaderData();
  return (
    <section className="jaali py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
        <div className="arch-frame"><img src={p.image} alt={p.name} className="arch aspect-[4/5] w-full object-cover" /></div>
        <div>
          <Link to="/products" className="eyebrow">← All Products</Link>
          <p className="eyebrow mt-8">{p.category}</p>
          <h1 className="mt-3 text-5xl text-royal">{p.name}</h1>
          <div className="mt-5 [&_.gold-rule]:justify-start"><Ornament /></div>
          <p className="mt-6 leading-relaxed text-muted-foreground">{p.description}</p>
          <h2 className="mt-8 text-2xl text-royal">Suitable Applications</h2>
          <ul className="mt-3 flex flex-wrap gap-2">{p.applications.map((a) => <li key={a} className="border border-gold/50 px-3 py-1 text-xs uppercase tracking-widest">{a}</li>)}</ul>
          <h2 className="mt-8 text-2xl text-royal">Specifications</h2>
          <p className="mt-2 text-sm text-muted-foreground">Detailed specifications are shared on enquiry.</p>
          <Link to="/contact" search={{ service: p.name }} className="btn-royal mt-10">Enquire for Pricing</Link>
        </div>
      </div>
    </section>
  );
}
