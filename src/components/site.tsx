import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, MessageCircle, Instagram, Mail, Phone, ArrowRight } from "lucide-react";
import { CONTACT, services, whatsappLink } from "@/lib/site-data";
import logoWordmark from "@/assets/logo-wordmark.png";
import logoFull from "@/assets/logo-full.jpg";

// Site map (used by the header and footer)
const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/why-choose-us", label: "Why Choose Us" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Logo({ className = "h-[3.75rem]" }: { className?: string }) {
  return (
    <Link to="/" className="block shrink-0" aria-label="MEHKAM home">
      <img src={logoWordmark} alt="MEHKAM" className={`w-auto ${className}`} />
    </Link>
  );
}

const navLinkClass =
  "relative whitespace-nowrap py-1 font-display text-[0.76rem] font-bold uppercase tracking-[0.14em] text-royal/80 transition-colors hover:text-royal " +
  "after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-500 hover:after:w-full";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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
      {/* Fixed to the top; <main> has matching top padding (pt-20) */}
      <header
        className={`fixed inset-x-0 top-0 z-50 h-20 border-b bg-cream/95 backdrop-blur transition-shadow duration-500 ${scrolled ? "shadow-[0_12px_30px_-22px_rgba(107,39,55,0.45)]" : ""}`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-6">
          <Logo />

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className={navLinkClass}
                activeProps={{ className: "!text-royal after:w-full" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <button
            className="text-royal lg:hidden"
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
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto smoke-wash px-6 pb-12 animate-in fade-in"
        >
          <div className="flex h-20 items-center justify-between">
            <Logo />
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-royal">
              <X strokeWidth={1.4} />
            </button>
          </div>
          <nav className="mt-8 flex flex-col">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b py-5 font-display text-xl font-semibold text-royal hover:text-gold"
              >
                {n.label}
                <ArrowRight className="size-4 text-gold" strokeWidth={1.2} />
              </Link>
            ))}
          </nav>
          <p className="mt-auto pt-12 text-center font-display text-xs tracking-[0.24em] text-royal/70">
            Fragrance That Celebrates Moments
          </p>
        </div>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-16 pb-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <img
            src={logoFull}
            alt="MEHKAM — Fragrance That Celebrates Moments"
            className="w-44 rounded-full"
          />
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-5">Services</p>
          <ul className="space-y-3 text-sm text-charcoal/80">
            {services.map((s) => (
              <li key={s.id}>
                <Link to="/services" hash={s.id} className="hover:text-gold">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow mb-5">Explore</p>
          <ul className="space-y-3 text-sm text-charcoal/80">
            {nav.slice(1).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-5">Contact</p>
          <ul className="space-y-3 text-sm text-charcoal/80">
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
                className="flex items-center gap-3 hover:text-gold"
              >
                <Instagram className="size-4 text-gold" strokeWidth={1.4} />
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 border-t px-6 py-6 font-display text-[0.65rem] tracking-[0.2em] text-royal/60 sm:flex-row">
        <span>© {new Date().getFullYear()} MEHKAM LUXE</span>
        <span>Fragrance That Celebrates Moments</span>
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
      className="fixed bottom-6 right-6 z-40 grid size-13 place-items-center rounded-full bg-gradient-to-br from-[#c98a6c] to-[#a7654b] text-white shadow-lg transition hover:brightness-110"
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
      {eyebrow && <p className={`eyebrow mb-5 ${light ? "!text-gold-soft" : ""}`}>{eyebrow}</p>}
      <h2 className={`text-3xl md:text-[2.6rem] ${light ? "!text-cream" : ""}`}>{title}</h2>
      {centered && <div className="rose-rule mt-6 justify-center">◆</div>}
      {children && (
        <p className={`mt-6 leading-relaxed ${light ? "text-cream/75" : "text-muted-foreground"}`}>
          {children}
        </p>
      )}
    </div>
  );
}

/** Inner-page banner: text on a soft smoke wash beside a clear (un-darkened) photo. */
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
    <section className="grid smoke-wash md:grid-cols-2">
      <div className="flex items-center px-6 py-16 md:py-24 md:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] md:pr-12">
        <div className="animate-rise">
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="text-4xl leading-[1.15] md:text-5xl">{title}</h1>
          {subtitle && <p className="mt-6 max-w-md text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      <div className="relative min-h-[16rem] md:min-h-[24rem]">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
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
    <section className="smoke-wash border-t py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <p className="eyebrow mb-5">Begin your scent experience</p>
        <h2 className="text-3xl md:text-[2.6rem]">{title}</h2>
        <div className="rose-rule mt-6">◆</div>
        <Link to="/contact" className="btn-royal mt-10">
          {cta} <ArrowRight className="size-4" strokeWidth={1.4} />
        </Link>
      </div>
    </section>
  );
}
