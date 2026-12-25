import { MapPin, Clock, ArrowUpRight, Phone } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import Marquee from "../components/Marquee";
import CtaBand from "../components/CtaBand";
import stillCity from "../assets/still-city.webp";
import { OFFICES, HOURS, PHONE, TEL } from "../data/site";

const regions = ["Telangana", "Andhra Pradesh", "Karnataka", "Tamil Nadu", "Maharashtra", "Delhi"];

export default function Locations() {
  useSEO({
    title: "Our Offices in Hyderabad | ECIL & Gajularamaram | Keerthi Enterprises",
    description: "Visit Keerthi Enterprises at our ECIL head office or Gajularamaram branch in Hyderabad, or get advice anywhere in India by phone and WhatsApp.",
    canonical: "/locations",
  });

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Locations"
        title="Visit us in Hyderabad."
        intro="Two offices in the city, and advice for clients anywhere in India by phone and WhatsApp."
        image={stillCity}
        position="center 55%"
      />

      {OFFICES.map((o, i) => (
        <section key={o.id} id={o.id} className={i % 2 === 0 ? "bg-white" : "bg-paper"}>
          <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32 grid gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2 lg:pl-6" : "lg:pr-6"}`}>
              <p className="text-sm font-medium text-gold-deep">{o.type}</p>
              <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] mt-4">{o.name}</h2>

              <dl className="mt-10 border-t border-ink/10">
                <div className="flex gap-4 py-5 border-b border-ink/10">
                  <dt><MapPin size={18} className="text-gold-deep mt-1" /><span className="sr-only">Address</span></dt>
                  <dd className="text-[17px] text-slate2 leading-relaxed">{o.address}</dd>
                </div>
                <div className="flex gap-4 py-5 border-b border-ink/10">
                  <dt><Clock size={18} className="text-gold-deep mt-1" /><span className="sr-only">Hours</span></dt>
                  <dd className="text-[17px] text-slate2">{HOURS}</dd>
                </div>
                <div className="flex gap-4 py-5 border-b border-ink/10">
                  <dt><Phone size={18} className="text-gold-deep mt-1" /><span className="sr-only">Phone</span></dt>
                  <dd><a href={TEL} className="text-[17px] text-ink hover:text-gold-deep transition-colors tabular">{PHONE}</a></dd>
                </div>
              </dl>

              <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-10">
                Get directions <ArrowUpRight size={17} />
              </a>
            </Reveal>

            <Reveal delay={0.08} className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <div className="relative h-[360px] md:h-[520px] rounded-[24px] overflow-hidden bg-line">
                <iframe
                  src={o.embed}
                  className="w-full h-full border-0 grayscale-[0.6] contrast-[1.05] hover:grayscale-0 transition-[filter] duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map of ${o.name}`}
                ></iframe>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="bg-ink text-white py-20 md:py-28 overflow-hidden">
        <Reveal className="max-w-[1320px] mx-auto px-5 md:px-8">
          <h2 className="display text-[clamp(2.25rem,4.5vw,3.75rem)] max-w-3xl">Serving clients across India.</h2>
          <p className="mt-5 text-lg text-white/65 max-w-xl">Based in Hyderabad, we advise families and businesses in these states and beyond.</p>
        </Reveal>
        <Marquee
          items={regions}
          className="mt-14"
          itemClassName="text-[clamp(2rem,4.5vw,3.75rem)] font-semibold tracking-[-0.04em] text-white/30 hover:text-white transition-colors"
        />
      </section>

      <CtaBand title="Prefer to talk first?" text={`Call us on ${PHONE}, or send a WhatsApp message and we'll get back to you.`} />
    </div>
  );
}
