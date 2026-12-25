import { Link } from "react-router-dom";
import { UserRound, Zap, Handshake, GraduationCap, ArrowRight, MapPin } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";
import ScrollHighlight from "../components/ScrollHighlight";
import CtaBand from "../components/CtaBand";
import logo from "../assets/logo-mark.webp";
import stillFamily from "../assets/still-family.webp";
import { STATS, GSTIN, MSME, OFFICES, FOUNDED } from "../data/site";

const values = [
  { icon: UserRound, title: "Advice that starts with you", text: "We learn about your family, income and business before recommending a single plan." },
  { icon: Zap, title: "Fast, personal claim support", text: "One team stays with you from the first call to final settlement." },
  { icon: Handshake, title: "Strong insurer partnerships", text: "We work with LIC, Star Health, ICICI, TATA AIG and 20+ other insurers." },
  { icon: GraduationCap, title: "Experienced advisors", text: "Our advisors bring more than ten years of experience reading the fine print for you." },
];

export default function About() {
  useSEO({
    title: "About Keerthi Enterprises | Insurance Brokers in Hyderabad since 2017",
    description: "Since 2017 Keerthi Enterprises has helped 10,000+ families and businesses choose insurance with confidence. GST and MSME registered, with two offices in Hyderabad.",
    canonical: "/about",
  });

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="About us"
        title="A Hyderabad firm built on trust."
        intro={`Since ${FOUNDED}, we've helped more than 10,000 families and businesses choose insurance with confidence.`}
        image={stillFamily}
        position="center 32%"
      />

      {/* Statement */}
      <section className="bg-white">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-28 md:py-40 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <img src={logo} alt="Keerthi Enterprises crest" className="w-24 h-24 md:w-32 md:h-32 object-contain" />
          </div>
          <ScrollHighlight
            className="lg:col-span-9 display !font-medium text-[clamp(1.9rem,3.6vw,3.4rem)] !leading-[1.15] text-ink"
            dimClass="opacity-[0.14]"
            text="We believe insurance should be easy to understand, fair to buy and dependable when you claim. So we take the time to understand what you need, compare plans across more than twenty insurers, and stay with you long after the policy is issued."
          />
        </div>
      </section>

      {/* Values */}
      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32">
          <Reveal>
            <h2 className="display text-[clamp(2.25rem,4.5vw,3.75rem)] max-w-2xl">What guides our work.</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-ink/10 rounded-[24px] overflow-hidden sm:grid-cols-2">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={(i % 2) * 0.06} className="bg-paper p-8 md:p-12">
                  <Icon size={26} strokeWidth={1.5} className="text-gold-deep" />
                  <h3 className="mt-10 text-2xl md:text-3xl font-semibold tracking-[-0.03em]">{v.title}</h3>
                  <p className="mt-3 text-[17px] text-slate2 leading-relaxed max-w-md">{v.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-ink text-white">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-14">
            {[
              { value: STATS.clients, suffix: "+", label: "Families and businesses served" },
              { value: STATS.years, suffix: "+", label: "Years of advisory experience" },
              { value: STATS.insurers, suffix: "+", label: "Insurance partners" },
              { value: OFFICES.length, suffix: "", label: "Offices in Hyderabad" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="pr-3 sm:pr-6 flex flex-col-reverse border-l border-white/15 pl-4 md:pl-8">
                <dt className="mt-3 text-[15px] text-white/60 max-w-[12rem]">{s.label}</dt>
                <dd className="display text-[clamp(1.85rem,6vw,5.5rem)] text-gold-light">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Credentials + offices */}
      <section className="bg-white">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32 grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="display text-[clamp(2.25rem,4.5vw,3.75rem)]">Registered and accountable.</h2>
            <p className="mt-6 text-lg text-slate2 leading-relaxed max-w-md">
              Keerthi Enterprises is registered for GST and certified under the Government of India's MSME (Udyam) scheme.
            </p>
            <dl className="mt-10 border-t border-ink/10">
              <div className="py-6 border-b border-ink/10 flex flex-wrap justify-between gap-2">
                <dt className="text-slate2">GSTIN</dt>
                <dd className="text-lg font-semibold tracking-[0.04em] tabular">{GSTIN}</dd>
              </div>
              <div className="py-6 border-b border-ink/10 flex flex-wrap justify-between gap-2">
                <dt className="text-slate2">MSME (Udyam)</dt>
                <dd className="text-lg font-semibold tracking-[0.04em] tabular break-all">{MSME}</dd>
              </div>
            </dl>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7 grid gap-4 content-start">
            {OFFICES.map((o, i) => (
              <Reveal key={o.id} delay={i * 0.08}>
                <Link to={`/locations#${o.id}`} className="group block rounded-[24px] bg-paper p-8 md:p-10 hover:bg-ink hover:text-white transition-colors duration-500">
                  <p className="text-sm font-medium text-gold-deep group-hover:text-gold-light transition-colors">{o.type}</p>
                  <h3 className="mt-3 text-2xl md:text-3xl font-semibold tracking-[-0.03em] flex items-center justify-between gap-4">
                    {o.name}
                    <ArrowRight size={22} className="shrink-0 transition-transform group-hover:translate-x-1" />
                  </h3>
                  <p className="mt-4 flex gap-3 text-slate2 group-hover:text-white/70 leading-relaxed transition-colors">
                    <MapPin size={18} className="shrink-0 mt-1" /> {o.address}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Talk to someone who knows insurance." />
    </div>
  );
}
