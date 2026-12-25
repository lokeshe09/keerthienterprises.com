import { Star } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";
import CtaBand from "../components/CtaBand";
import headerImage from "../assets/svc-life.webp";
import { STATS, TESTIMONIALS } from "../data/site";

function Stars({ size = 15 }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label="Rated 5 out of 5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} size={size} className="fill-gold text-gold" aria-hidden="true" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  useSEO({
    title: "Client Reviews | Keerthi Enterprises, Hyderabad",
    description: "Rated 4.9 out of 5 by the families and businesses we work with. Read what clients say about Keerthi Enterprises' advice and claim support.",
    canonical: "/testimonials",
  });

  const [featured, ...rest] = TESTIMONIALS;

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Client reviews"
        title="What our clients say."
        intro="Families and business owners on the advice and claim support they received from our team."
        image={headerImage}
        position="center 40%"
      >
        <dl className="grid grid-cols-2 gap-6 max-w-sm">
          <div className="flex flex-col-reverse border-l border-white/20 pl-4">
            <dt className="text-sm text-white/60 mt-1">Average rating</dt>
            <dd className="display text-4xl md:text-5xl text-gold-light"><CountUp value={STATS.rating} decimals={1} /></dd>
          </div>
          <div className="flex flex-col-reverse border-l border-white/20 pl-4">
            <dt className="text-sm text-white/60 mt-1">Clients served</dt>
            <dd className="display text-4xl md:text-5xl text-gold-light"><CountUp value={STATS.clients} suffix="+" /></dd>
          </div>
        </dl>
      </PageHeader>

      {/* Featured */}
      <section className="bg-white">
        <Reveal as="figure" className="max-w-[1320px] mx-auto px-5 md:px-8 py-28 md:py-40">
          <Stars size={18} />
          <blockquote className="mt-10 display !font-medium text-[clamp(2.1rem,5vw,4.75rem)] !leading-[1.06] max-w-5xl">
            “{featured.text}”
          </blockquote>
          <figcaption className="mt-12 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-lg font-semibold">{featured.name}</span>
            <span className="text-slate2">{featured.role}, {featured.service.toLowerCase()}</span>
          </figcaption>
        </Reveal>
      </section>

      {/* Others */}
      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32 grid gap-4 md:grid-cols-3">
          {rest.map((t, i) => (
            <Reveal as="figure" key={t.name} delay={i * 0.08} className="rounded-[24px] bg-white p-8 md:p-10 flex flex-col">
              <Stars />
              <blockquote className="mt-8 text-2xl font-medium tracking-[-0.03em] leading-snug flex-grow">“{t.text}”</blockquote>
              <figcaption className="mt-10 pt-6 border-t border-ink/10">
                <span className="block font-semibold">{t.name}</span>
                <span className="block text-sm text-slate2 mt-1">{t.role}, {t.service.toLowerCase()}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title="Join 10,000+ protected clients." />
    </div>
  );
}
