import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, MessageCircle, Instagram, Mail, Phone } from "lucide-react";
import { CONTACT, whatsappLink } from "@/lib/site-data";

// Site map (used by the header and footer)
const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/why-choose-us", label: "Why Choose Us" },
  { to: "/contact", label: "Contact Us" },
] as const;

const headerNav = nav;

export function Logo({ center = false }: { center?: boolean }) {
  return (
    <Link
      to="/"
      className={`flex flex-col leading-none ${center ? "items-center text-center" : ""}`}
    >
      <span className="font-display text-2xl tracking-[0.25em] text-royal md:text-3xl">MEHKAM</span>
      <span className="eyebrow mt-1 text-[0.6rem]">L U X E</span>
    </Link>
  );
}

const navLinkClass =
  "relative whitespace-nowrap py-1 text-[0.7rem] uppercase tracking-[0.16em] text-foreground/80 transition-colors hover:text-gold " +
  "after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-500 hover:after:w-full";

function Diamond() {
  return <span className="inline-block size-1.5 rotate-45 bg-gold" aria-hidden />;
}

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
      <header className="sticky top-0 z-50 border-b border-gold/40 bg-cream/95 shadow-[0_10px_30px_-20px_rgba(85,58,45,0.35)] backdrop-blur">
        {/* Royal tagline strip: collapses once the visitor scrolls */}
        <div
          className={`grid transition-[grid-template-rows] duration-500 ${scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]"}`}
        >
          <div className="overflow-hidden">
            <div className="jaali-dark border-b border-gold/30 text-cream">
              <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-6 py-2">
                <span className="hidden h-px w-12 bg-gradient-to-r from-transparent to-gold sm:block" />
                <Diamond />
                <p className="font-display text-[0.8rem] italic uppercase tracking-[0.4em] text-gold-soft sm:text-sm">
                  The Royal Art of Fragrance
                </p>
                <Diamond />
                <span className="hidden h-px w-12 bg-gradient-to-l from-transparent to-gold sm:block" />
              </div>
            </div>
          </div>
        </div>

        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}
        >
          {/* Logo on the left */}
          <Logo />

          {/* Desktop: all links + CTA in a single line on the right */}
          <nav
            className="hidden items-center gap-5 whitespace-nowrap xl:flex 2xl:gap-7"
            aria-label="Primary"
          >
            {headerNav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className={navLinkClass}
                activeProps={{ className: "text-gold after:w-full" }}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/contact" className="btn-royal ml-1 whitespace-nowrap !px-5 !py-3">
              Enquire Now
            </Link>
          </nav>

          <button
            className="text-royal xl:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu />
          </button>
        </div>

        {/* Gold hairline accent */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      </header>

      {/* Mobile menu lives outside <header>: the header's backdrop-blur would otherwise
          trap this fixed overlay inside the header's own box. */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] overflow-y-auto jaali-dark pb-12 text-cream animate-in fade-in"
        >
          <div className="flex justify-end p-6">
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <X />
            </button>
          </div>
          <div className="flex flex-col items-center gap-3 pt-2">
            <p className="font-display text-sm italic uppercase tracking-[0.4em] text-gold-soft">
              The Royal Art of Fragrance
            </p>
            <div className="gold-rule">
              <Diamond />
            </div>
          </div>
          <nav className="flex flex-col items-center gap-5 pt-8">
            {headerNav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="font-display text-3xl hover:text-gold"
              >
                {n.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-gold-outline mt-6">
              Enquire Now
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="jaali-dark text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl tracking-[0.25em]">
            MEHKAM <span className="text-gold">LUXE</span>
          </p>
          <p className="mt-4 max-w-sm font-display text-xl italic text-ivory/80">
            Where Royal Traditions Meet the Art of Fragrance.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-2 text-sm text-ivory/80">
            {nav.slice(1).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Connect</p>
          <ul className="space-y-3 text-sm text-ivory/80">
            <li className="flex gap-2">
              <Phone className="size-4 text-gold" />
              {CONTACT.phone}
            </li>
            <li className="flex gap-2">
              <Mail className="size-4 text-gold" />
              {CONTACT.email}
            </li>
            <li>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex gap-2 hover:text-gold"
              >
                <Instagram className="size-4 text-gold" />
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/20 py-6 text-center text-xs tracking-widest text-ivory/50">
        © {new Date().getFullYear()} MEHKAM LUXE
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
      className="fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-royal text-cream shadow-lg transition hover:bg-gold hover:text-charcoal"
    >
      <MessageCircle />
    </a>
  );
}

export function Ornament() {
  return (
    <div className="gold-rule justify-center">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M12 2c3 4 3 8 0 10-3-2-3-6 0-10Zm0 20c-3-4-3-8 0-10 3 2 3 6 0 10ZM2 12c4-3 8-3 10 0-2 3-6 3-10 0Zm20 0c-4 3-8 3-10 0 2-3 6-3 10 0Z" />
      </svg>
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  children,
  light,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className={`text-4xl md:text-5xl ${light ? "text-cream" : "text-royal"}`}>{title}</h2>
      <div className="mt-5">
        <Ornament />
      </div>
      {children && (
        <p className={`mt-5 leading-relaxed ${light ? "text-ivory/80" : "text-muted-foreground"}`}>
          {children}
        </p>
      )}
    </div>
  );
}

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
    <section className="relative flex min-h-[60vh] items-end overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 hero-overlay" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 text-cream animate-rise">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="max-w-3xl text-5xl leading-tight md:text-7xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-xl text-ivory/85">{subtitle}</p>}
      </div>
    </section>
  );
}

export function FinalCta({
  title = "Let Every Celebration Leave a Lasting Impression.",
  cta = "Let's Connect",
}: {
  title?: string;
  cta?: string;
}) {
  return (
    <section className="jaali-dark py-24 text-center text-cream">
      <div className="mx-auto max-w-3xl px-6">
        <Ornament />
        <h2 className="mt-6 text-4xl md:text-6xl">{title}</h2>
        <Link to="/contact" className="btn-gold-outline mt-10">
          {cta}
        </Link>
      </div>
    </section>
  );
}
