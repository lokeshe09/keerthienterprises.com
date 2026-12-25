import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import SectionNav from "../components/SectionNav";
import ServiceShell from "../components/ServiceShell";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";
import servicesVideo from "../assets/services-video.mp4";
import servicesPoster from "../assets/services-poster.jpg";
import heroVideo from "../assets/hero-video.mp4";
import heroPoster from "../assets/hero-poster.jpg";
import { SERVICES, STATS } from "../data/site";

const tones = ["white", "paper", "ink", "white"];

const questions = [
  { q: "Is your advice really free?", a: "Yes. Comparisons, consultations and claim support carry no fees." },
  { q: "What do I need to buy a policy?", a: "Usually ID and address proof such as Aadhaar or PAN. For motor cover, your RC and previous policy." },
  { q: "Can you help with a claim on an existing policy?", a: "Yes. Call or WhatsApp us and we'll coordinate with your insurer through to settlement." },
];

export default function Services() {
  useSEO({
    title: "Insurance Services | Life, Health, Motor & Business Insurance | Keerthi Enterprises",
    description: "Life, health, motor and business (non-motor) insurance from 20+ insurers, with free advice and claim support from Keerthi Enterprises, Hyderabad.",
    canonical: "/services",
  });

  const navItems = SERVICES.map((s) => ({ id: s.id, label: s.name }));

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Services"
        title="Insurance for every part of your life."
        intro={`One advisor for life, health, motor and business cover, with plans compared across ${STATS.insurers}+ insurers.`}
        image={servicesPoster}
        video={servicesVideo}
        position="center 60%"
        caption="Hyderabad, at dusk"
      />

      <SectionNav items={navItems} />

      {SERVICES.map((service, i) => (
        <section key={service.id} id={service.id} className="scroll-mt-[124px]">
          <ServiceShell service={service} tone={tones[i]} />
        </section>
      ))}

      {/* Quick answers */}
      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="display text-[clamp(2.25rem,4.5vw,3.75rem)]">Before you choose.</h2>
            <Link to="/faq" className="link-arrow mt-8 text-[15px]">
              Read all questions <ArrowRight size={15} />
            </Link>
          </Reveal>
          <dl className="lg:col-span-7">
            {questions.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.06} className="py-7 border-t border-ink/10 first:border-t-0 first:pt-0">
                <dt className="text-xl font-semibold tracking-[-0.02em]">{item.q}</dt>
                <dd className="mt-2 text-slate2 leading-relaxed">{item.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand video={heroVideo} poster={heroPoster} title="Not sure which cover you need?" text="Tell us about your family, vehicle or business, and we'll recommend options from leading insurers." />
    </div>
  );
}
