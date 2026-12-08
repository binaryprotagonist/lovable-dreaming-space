import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, Instagram, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/site";
import { CONTACT, images, services, whatsappLink } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const service = search["service"];
    return typeof service === "string" ? { service } : {};
  },
  head: () => ({
    meta: [
      { title: "Contact Us — MEHKAM LUXE" },
      {
        name: "description",
        content:
          "Enquire about fragrance experiences for your wedding, corporate event, festival or private party.",
      },
      { property: "og:title", content: "Let's Create Your Fragrance Experience" },
      {
        property: "og:description",
        content: "Tell us about your celebration and we will be in touch.",
      },
    ],
  }),
  component: Contact,
});

const field =
  "w-full border border-gold/50 bg-cream px-4 py-3 text-sm outline-none transition focus:border-royal";

function Contact() {
  const { service } = Route.useSearch();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    event: service ?? "",
    date: "",
    message: "",
  });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello MEHKAM LUXE, I'd like to enquire about a fragrance experience.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.event && `Occasion: ${form.event}`,
      form.date && `Event date: ${form.date}`,
      form.message && `Details: ${form.message}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Create Your Fragrance Experience."
        subtitle="Tell us about your celebration and we will be in touch."
        image={images.hero}
      />
      <section className="jaali py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-5">
          <div className="md:col-span-3">
            <p className="eyebrow mb-3">Enquiry</p>
            <h2 className="text-4xl text-royal">Request a Consultation</h2>
            <form onSubmit={submit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <input
                required
                placeholder="Your name"
                value={form.name}
                onChange={set("name")}
                className={field}
              />
              <input
                required
                type="tel"
                placeholder="Phone number"
                value={form.phone}
                onChange={set("phone")}
                className={field}
              />
              <select value={form.event} onChange={set("event")} className={field}>
                <option value="">Type of occasion</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
                {service && !services.some((s) => s.title === service) && (
                  <option value={service}>{service}</option>
                )}
              </select>
              <input type="date" value={form.date} onChange={set("date")} className={field} />
              <textarea
                rows={5}
                placeholder="Tell us about your venue and celebration"
                value={form.message}
                onChange={set("message")}
                className={`${field} sm:col-span-2`}
              />
              <button type="submit" className="btn-royal sm:col-span-2">
                <MessageCircle className="size-4" /> Send Enquiry on WhatsApp
              </button>
            </form>
          </div>
          <aside className="md:col-span-2">
            <p className="eyebrow mb-3">Connect</p>
            <h2 className="text-4xl text-royal">Get in Touch</h2>
            <ul className="mt-8 space-y-5 text-muted-foreground">
              <li className="flex items-center gap-3">
                <Phone className="size-5 text-gold" />
                {CONTACT.phone}
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-5 text-gold" />
                {CONTACT.email}
              </li>
              <li>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 hover:text-gold"
                >
                  <Instagram className="size-5 text-gold" />
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(
                    "Hello MEHKAM LUXE, I'd like to enquire about a fragrance experience.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 hover:text-gold"
                >
                  <MessageCircle className="size-5 text-gold" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
