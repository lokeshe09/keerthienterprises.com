import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, ChevronDown, ArrowUpRight, Check, ArrowRight } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import OpenBadge from "../components/OpenBadge";
import { PHONE, TEL, EMAIL, HOURS, OFFICES, waLink } from "../data/site";

const insuranceTypes = [
  { value: "Life insurance", label: "Life insurance" },
  { value: "Health insurance", label: "Health insurance" },
  { value: "Motor insurance", label: "Motor insurance" },
  { value: "Business (non-motor) insurance", label: "Business (non-motor) insurance" },
  { value: "General consultation", label: "Not sure yet, I'd like advice" },
];

export default function Contact() {
  useSEO({
    title: "Contact Keerthi Enterprises | Free Insurance Quote in Hyderabad",
    description: "Talk to an insurance advisor. Call +91 63098 32224, message us on WhatsApp, or send your details for a free quote from leading insurers.",
    canonical: "/contact",
  });

  const [formData, setFormData] = useState({ name: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (sent) setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hello Keerthi Enterprises,

I'd like a quote. My details:

- *Name:* ${formData.name.trim()}
- *Phone:* ${formData.phone.trim()}
- *Interested in:* ${formData.service || "General consultation"}
- *Details:* ${formData.message.trim() || "None provided"}`;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const channels = [
    { icon: Phone, label: "Call us", value: PHONE, href: TEL, note: HOURS },
    { icon: MessageCircle, label: "WhatsApp", value: "Message an advisor", href: waLink("Hi Keerthi Enterprises, I'd like help with insurance."), note: "Send a question, a quote request or your policy", external: true },
    { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, note: "For documents and policy copies" },
    { icon: MapPin, label: "Visit", value: OFFICES[0].name, href: "/locations", note: "And our Gajularamaram branch" },
  ];

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Contact"
        title="Talk to an advisor."
        intro="Tell us what you'd like to protect. We'll come back with options from leading insurers, free of charge."
      >
        <OpenBadge />
      </PageHeader>

      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid gap-6 lg:grid-cols-12 items-start">
          {/* Form */}
          <Reveal className="lg:col-span-7 rounded-[28px] bg-white p-6 sm:p-10 md:p-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.04em]">Request a free quote</h2>
            <p className="mt-3 text-slate2">Your details open in WhatsApp, ready to send to our team.</p>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium mb-2">Full name</label>
                  <input id="contact-name" type="text" name="name" required autoComplete="name" value={formData.name} onChange={handleChange} className="field" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium mb-2">Phone number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="[0-9+ \-]{10,16}"
                    title="Use 10 to 16 characters: digits, spaces, + or -"
                    value={formData.phone}
                    onChange={handleChange}
                    className="field tabular"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-service" className="block text-sm font-medium mb-2">What would you like to cover?</label>
                <div className="relative">
                  <select id="contact-service" name="service" required value={formData.service} onChange={handleChange} className="field appearance-none pr-12">
                    <option value="" disabled>Choose a type of insurance</option>
                    {insuranceTypes.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium mb-2">
                  Anything we should know? <span className="text-slate2 font-normal">(optional)</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="field resize-y min-h-[120px]"
                  placeholder="For example: family of four, renewing a car policy, a shop in Kompally"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button type="submit" className="btn btn-ink !px-8">
                  Send on WhatsApp <ArrowRight size={17} className="arrow" />
                </button>
                {sent && (
                  <p className="flex items-center gap-2 text-sm text-slate2" role="status">
                    <Check size={16} className="text-green-600" /> WhatsApp opened with your details. Tap send to reach us.
                  </p>
                )}
              </div>
            </form>
          </Reveal>

          {/* Direct channels */}
          <div className="lg:col-span-5 grid gap-4">
            {channels.map((c, i) => {
              const Icon = c.icon;
              const inner = (
                <>
                  <span className="w-12 h-12 rounded-full bg-paper group-hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors">
                    <Icon size={20} strokeWidth={1.6} className="text-gold-deep group-hover:text-gold-light transition-colors" />
                  </span>
                  <span className="min-w-0 flex-grow">
                    <span className="block text-sm text-slate2 group-hover:text-white/60 transition-colors">{c.label}</span>
                    <span className="block mt-1 text-lg font-semibold tracking-[-0.02em] break-all">{c.value}</span>
                    <span className="block mt-1 text-sm text-slate2 group-hover:text-white/60 transition-colors">{c.note}</span>
                  </span>
                  <ArrowUpRight size={20} className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </>
              );
              const cls = "group flex items-start gap-5 rounded-[24px] bg-white p-6 md:p-7 hover:bg-ink hover:text-white transition-colors duration-500";
              return (
                <Reveal key={c.label} delay={i * 0.06}>
                  {c.external ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                  ) : c.href.startsWith("/") ? (
                    <Link to={c.href} className={cls}>{inner}</Link>
                  ) : (
                    <a href={c.href} className={cls}>{inner}</a>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
