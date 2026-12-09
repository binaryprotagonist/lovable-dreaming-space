import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, MessageCircle, Instagram, Mail, Phone, ArrowRight } from "lucide-react";
import { CONTACT, services, whatsappLink } from "@/lib/site-data";

// Site map (used by the header and footer)
const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/why-choose-us", label: "Why Choose Us" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex flex-col leading-none" aria-label="MEHKAM LUXE home">
      <span
        className={`font-display text-[1.6rem] font-normal tracking-[0.32em] md:text-[1.85rem] ${light ? "text-cream" : "text-royal"}`}
      >
        MEHKAM
      </span>
      <span className="mt-1.5 text-[0.55rem] tracking-[0.62em] text-gold">LUXE</span>
    </Link>
  );
}

const navLinkClass =
  "relative whitespace-nowrap py-1 text-[0.68rem] uppercase tracking-[0.2em] text-foreground/75 transition-colors hover:text-foreground " +
  "after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-500 hover:after:w-full";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b bg-cream/95 backdrop-blur transition-shadow duration-500 ${scrolled ? "shadow-[0_12px_30px_-24px_rgba(30,26,23,0.45)]" : ""}`}
      >
        {/* Tagline strip: collapses once the visitor scrolls */}
        <div
          className={`grid transition-[grid-template-rows] duration-500 ${scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]"}`}
        >
          <div className="overflow-hidden">
            <div className="bg-espresso text-cream">
              <p className="mx-auto max-w-7xl px-6 py-2 text-center font-display text-[0.8rem] italic tracking-[0.32em] text-gold-soft">
                The Royal Art of Fragrance
              </p>
            </div>
          </div>
        </div>

        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}
        >
          <Logo />

          <nav
            className="hidden items-center gap-6 whitespace-nowrap xl:flex 2xl:gap-8"
            aria-label="Primary"
          >
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className={navLinkClass}
                activeProps={{ className: "!text-foreground after:w-full" }}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/contact" className="btn-royal ml-2 !px-5 !py-3">
              Book a Consultation
            </Link>
          </nav>

          <button
            className="text-royal xl:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu strokeWidth={1.4} />
          </button>
        </div>
      </header>

      {/* Mobile menu lives outside <header>: the header's backdrop-blur would otherwise
          trap this fixed overlay inside the header's own box. */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-espresso px-6 pb-12 text-cream animate-in fade-in"
        >
          <div className="flex items-center justify-between py-6">
            <Logo light />
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <X strokeWidth={1.4} />
            </button>
          </div>
          <nav className="mt-10 flex flex-col">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-cream/10 py-4 font-display text-3xl font-light hover:text-gold-soft"
              >
                {n.label}
                <ArrowRight className="size-4 text-gold" strokeWidth={1.2} />
              </Link>
            ))}
          </nav>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="btn-gold-outline mt-10 self-start"
          >
            Book a Consultation
          </Link>
          <p className="mt-auto pt-12 font-display text-sm italic tracking-[0.3em] text-gold-soft">
            The Royal Art of Fragrance
          </p>
        </div>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-20 pb-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-xs font-display text-xl font-light italic leading-snug text-cream/75">
            Where Royal Traditions Meet the Art of Fragrance.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-5">Services</p>
          <ul className="space-y-3 text-sm text-cream/70">
            {services.map((s) => (
              <li key={s.id}>
                <Link to="/services" hash={s.id} className="hover:text-cream">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow mb-5">Explore</p>
          <ul className="space-y-3 text-sm text-cream/70">
            {nav.slice(1).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-cream">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-5">Contact</p>
          <ul className="space-y-3 text-sm text-cream/70">
            <li className="flex items-center gap-3">
              <Phone className="size-4 text-gold" strokeWidth={1.4} />
              {CONTACT.phone}
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 text-gold" strokeWidth={1.4} />
              {CONTACT.email}
            </li>
            <li>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-cream"
              >
                <Instagram className="size-4 text-gold" strokeWidth={1.4} />
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 border-t border-cream/10 px-6 py-6 text-[0.65rem] uppercase tracking-[0.24em] text-cream/45 sm:flex-row">
        <span>© {new Date().getFullYear()} MEHKAM LUXE</span>
        <span>Signature scent · Ambient scenting · Event fragrance</span>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hello MEHKAM LUXE, I'd like to enquire about a fragrance experience.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid size-13 place-items-center rounded-full bg-royal text-cream shadow-lg transition hover:bg-espresso"
    >
      <MessageCircle className="size-5" strokeWidth={1.5} />
    </a>
  );
}

/** Section heading: eyebrow, serif title and an optional lead paragraph. */
export function SectionTitle({
  eyebrow,
  title,
  children,
  light,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  light?: boolean;
  align?: "center" | "left";
}) {
  const centered = align === "center";
  return (
    <div className={`mb-14 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <h2
        className={`text-4xl font-light md:text-[3.25rem] ${light ? "text-cream" : "text-royal"}`}
      >
        {title}
      </h2>
      {children && (
        <p className={`mt-6 leading-relaxed ${light ? "text-cream/70" : "text-muted-foreground"}`}>
          {children}
        </p>
      )}
    </div>
  );
}

/** Inner-page banner: photo with a dark overlay and left-aligned title. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-espresso">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" />
      <div className="absolute inset-0 hero-overlay" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 text-cream animate-rise">
        <p className="eyebrow mb-5 !text-gold-soft">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl font-light leading-[1.08] md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-6 max-w-xl text-cream/75">{subtitle}</p>}
      </div>
    </section>
  );
}

/** Closing call to action used at the bottom of most pages. */
export function FinalCta({
  title = "Let every space and celebration leave a lasting impression.",
  cta = "Book a Consultation",
}: {
  title?: string;
  cta?: string;
}) {
  return (
    <section className="bg-ivory py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow mb-5">Begin your scent experience</p>
          <h2 className="text-4xl font-light text-royal md:text-5xl">{title}</h2>
        </div>
        <Link to="/contact" className="btn-royal shrink-0">
          {cta} <ArrowRight className="size-4" strokeWidth={1.4} />
        </Link>
      </div>
    </section>
  );
}
