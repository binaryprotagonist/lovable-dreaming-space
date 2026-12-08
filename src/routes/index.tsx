import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Cpu, CalendarHeart, Gem } from "lucide-react";
import { SectionTitle, FinalCta, Ornament } from "@/components/site";
import { images, services, products, families, gallery } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MEHKAM LUXE — Royal Fragrance Experiences for Weddings & Events" },
      { name: "description", content: "Creating extraordinary fragrance experiences for weddings, celebrations and special occasions." },
      { property: "og:title", content: "MEHKAM LUXE — Royal Fragrance Experiences" },
      { property: "og:description", content: "Where Royal Traditions Meet the Art of Fragrance." },
    ],
  }),
  component: Home,
});

const features = [
  { icon: Gem, title: "Premium Fragrance Selection", text: "Carefully selected fragrances for every mood and occasion." },
  { icon: Cpu, title: "Modern Fragrance Technology", text: "Discreet diffusion solutions that fill a space with elegance." },
  { icon: CalendarHeart, title: "Event-Focused Solutions", text: "Planned around the rhythm of your celebration." },
  { icon: Sparkles, title: "Personalised Experiences", text: "A fragrance atmosphere shaped to your story." },
];

function Home() {
  return (
    <>
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <img src={images.hero} alt="Royal Indian palace courtyard prepared for a wedding" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative mx-auto w-full max-w-7xl px-6 text-center text-cream animate-rise">
          <p className="eyebrow mb-6">Luxury Fragrance House · India</p>
          <h1 className="mx-auto max-w-4xl text-5xl leading-[1.05] md:text-8xl">Where Royal Traditions Meet the Art of <em className="font-accent text-gold-soft">Fragrance.</em></h1>
          <p className="mx-auto mt-6 max-w-xl text-ivory/85">Creating extraordinary fragrance experiences for weddings, celebrations and special occasions.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/services" className="btn-gold-outline">Explore Our Services</Link>
            <Link to="/contact" className="btn-royal">Enquire Now</Link>
          </div>
        </div>
      </section>

      <section className="jaali py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
          <div className="arch-frame mx-auto w-full max-w-sm"><img src={images.stillLife} alt="Attar bottles in a carved jharokha" className="arch aspect-[4/5] w-full object-cover" /></div>
          <div>
            <p className="eyebrow mb-4">Our Essence</p>
            <h2 className="text-5xl text-royal">The Essence of MEHKAM LUXE</h2>
            <div className="mt-6 [&_.gold-rule]:justify-start"><Ornament /></div>
            <p className="mt-6 leading-relaxed text-muted-foreground">MEHKAM LUXE is a luxury fragrance experience company bringing together carefully selected fragrances and modern diffusion solutions — so every celebration carries a scent as memorable as the moment itself.</p>
            <Link to="/about" className="btn-gold-outline mt-8 text-royal">Our Story</Link>
          </div>
        </div>
      </section>

      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Signature Experiences" title="Crafted for Every Occasion" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.id} className="group card-lift bg-card p-4 text-center">
                <div className="arch aspect-[3/4] overflow-hidden"><img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                <h3 className="mt-6 text-2xl text-royal">{s.title}</h3>
                <Link to="/services" hash={s.id} className="eyebrow mt-4 inline-block border-b border-gold pb-1">Discover More</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Our Products" title="Fragrance Solutions">Automatic fragrance machines, diffusers and curated fragrance oils.</SectionTitle>
          <div className="grid gap-8 md:grid-cols-3">
            {products.slice(0, 3).map((p) => (
              <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }} className="card-lift bg-cream">
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full object-cover" />
                <div className="p-6"><h3 className="text-2xl text-royal">{p.name}</h3><p className="mt-2 text-sm text-muted-foreground">{p.description}</p></div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center"><Link to="/products" className="btn-royal">View Products</Link></div>
        </div>
      </section>

      <section className="jaali-dark py-28 text-cream">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Fragrance Collection" title="A World of Exquisite Fragrances" light />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {families.map((f) => (
              <Link key={f} to="/fragrances" search={{ family: f }} className="arch group border border-gold/40 px-4 pb-10 pt-16 text-center transition hover:bg-gold hover:text-charcoal">
                <p className="font-display text-3xl">{f}</p>
                <p className="eyebrow mt-3 group-hover:text-charcoal">Explore</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Why MEHKAM LUXE" title="The Art of Atmosphere" />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="text-center">
                <div className="mx-auto grid size-16 place-items-center rounded-full border border-gold text-gold"><f.icon className="size-6" strokeWidth={1.2} /></div>
                <h3 className="mt-6 text-2xl text-royal">{f.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Gallery" title="Moments in Fragrance" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.slice(0, 4).map((g, i) => <img key={i} src={g.src} alt={g.cat} loading="lazy" className={`h-full w-full object-cover ${i % 2 ? "aspect-square" : "aspect-[3/4]"}`} />)}
          </div>
          <div className="mt-12 text-center"><Link to="/gallery" className="btn-gold-outline text-royal">View Gallery</Link></div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
