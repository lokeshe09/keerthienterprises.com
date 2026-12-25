import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, ArrowLeft, Star, ShieldCheck, FileCheck2, MessageCircle, SlidersHorizontal, BadgeCheck } from "lucide-react";
import useSEO from "../hooks/useSEO";
import { prefersReducedMotion } from "../hooks/useInView";
import LoopVideo from "../components/LoopVideo";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";
import Marquee from "../components/Marquee";
import ServicesScrolly from "../components/ServicesScrolly";
import CtaBand from "../components/CtaBand";
import heroVideo from "../assets/hero-video.mp4";
import heroPoster from "../assets/hero-poster.jpg";
import stillFamily from "../assets/still-family.webp";
import { PHONE, TEL, HOURS, GSTIN, MSME, STATS, INSURERS, TESTIMONIALS } from "../data/site";

const steps = [
  { title: "Tell us what you need", text: "Call, WhatsApp or visit us. We take time to understand your family, vehicle or business before we suggest anything." },
  { title: "We compare the market", text: `We compare plans from ${STATS.insurers}+ insurers and explain the differences in plain language: cover, exclusions and price.` },
  { title: "You choose, we set it up", text: "Pick the plan that fits your budget. We handle the forms, documents and policy issuance." },
  { title: "We stay for the claim", text: "When you need to claim, we deal with the paperwork and follow up with the insurer until it's settled." },
];

export default function Home() {
  useSEO({
    title: "Keerthi Enterprises | Life, Health, Motor & Business Insurance in Hyderabad",
    description:
      "Insurance broking for families and businesses. Compare plans from 20+ insurers, get free expert advice and end-to-end claim support. Offices in ECIL and Gajularamaram, Hyderabad.",
    canonical: "/",
  });

  // ---- Hero: footage settles into a rounded panel as you scroll away ----
  const mediaRef = useRef(null);
  const copyRef = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9)));
      if (mediaRef.current) {
        mediaRef.current.style.transform = `scale(${1 - 0.06 * p})`;
        mediaRef.current.style.borderRadius = `${32 * p}px`;
      }
      if (copyRef.current) {
        copyRef.current.style.transform = `translateY(${-70 * p}px)`;
        copyRef.current.style.opacity = String(1 - Math.min(1, p * 1.3));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // ---- Testimonials carousel ----
  const [quote, setQuote] = useState(0);
  const t = TESTIMONIALS[quote];
  const step = (d) => setQuote((q) => (q + d + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <div className="flex flex-col">
      {/* ================= HERO ================= */}
      <section className="relative h-[100svh] min-h-[640px] bg-ink text-white overflow-hidden">
        <div ref={mediaRef} className="absolute inset-0 overflow-hidden will-change-transform origin-center" aria-hidden="true">
          <LoopVideo src={heroVideo} poster={heroPoster} eager className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/10 to-transparent" />
        </div>

        <div ref={copyRef} className="relative z-10 h-full max-w-[1320px] mx-auto px-5 md:px-8 flex flex-col justify-end pb-14 md:pb-20">
          <h1 className="display text-[clamp(3.25rem,9vw,9rem)] max-w-5xl">
            <span className="rise block">Protect what</span>
            <span className="rise block" style={{ "--d": "0.1s" }}>matters most.</span>
          </h1>
          <div className="mt-8 md:mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="rise lg:col-span-6 text-lg md:text-xl text-white/80 leading-relaxed max-w-xl" style={{ "--d": "0.22s" }}>
              Life, health, motor and business insurance from India's leading insurers. Compared for you, set up for you, and supported at every claim.
            </p>
            <div className="rise lg:col-span-6 flex flex-wrap gap-3 lg:justify-end" style={{ "--d": "0.32s" }}>
              <Link to="/contact" className="btn btn-gold">
                Get a free quote <ArrowRight size={17} className="arrow" />
              </Link>
              <a href={TEL} className="btn btn-line-light tabular">
                <Phone size={16} /> {PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= NUMBERS ================= */}
      <section className="bg-white">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-36">
          <Reveal>
            <h2 className="display text-[clamp(2.25rem,5vw,4.5rem)] max-w-4xl">
              Trusted by families and businesses across India.
            </h2>
          </Reveal>
          <dl className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-y-12 border-t border-ink/10">
            {[
              { value: STATS.clients, suffix: "+", label: "Clients protected" },
              { value: STATS.years, suffix: "+", label: "Years of experience" },
              { value: STATS.insurers, suffix: "+", label: "Insurance partners" },
              { value: STATS.hospitals, suffix: "+", label: "Cashless network hospitals" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="pt-8 pr-3 sm:pr-6 flex flex-col-reverse">
                <dt className="mt-3 text-[15px] text-slate2">{s.label}</dt>
                <dd className="display text-[clamp(1.85rem,5.5vw,5rem)] text-ink">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= SERVICES (pinned on desktop) ================= */}
      <ServicesScrolly />

      {/* ================= INSURERS ================= */}
      <section className="bg-white py-20 md:py-28 border-b border-line">
        <Reveal className="max-w-[1320px] mx-auto px-5 md:px-8 flex flex-wrap items-end justify-between gap-4">
          <p className="text-[15px] text-slate2">Plans from India's leading insurers, and {STATS.insurers}+ partners in total.</p>
          <Link to="/about" className="link-arrow text-[15px] text-ink">
            Why insurers work with us <ArrowRight size={15} />
          </Link>
        </Reveal>
        <Marquee
          items={INSURERS}
          className="mt-10"
          itemClassName="text-[clamp(2rem,4.5vw,3.75rem)] font-semibold tracking-[-0.04em] text-ink/25 hover:text-ink transition-colors"
        />
      </section>

      {/* ================= HOW WE WORK ================= */}
      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-36 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">How we work.</h2>
                <p className="mt-6 text-lg text-slate2 max-w-md leading-relaxed">
                  Four steps, one point of contact, and no fees for our advice.
                </p>
              </Reveal>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} className="grid grid-cols-[auto_1fr] gap-6 md:gap-10 py-10 border-t border-ink/10 first:border-t-0 first:pt-0">
                <span className="text-sm font-medium text-gold-deep tabular pt-2">0{i + 1}</span>
                <div>
                  <h3 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em]">{s.title}</h3>
                  <p className="mt-3 text-[17px] text-slate2 leading-relaxed max-w-lg">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= WHY US (bento) ================= */}
      <section className="bg-white">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-36">
          <Reveal>
            <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] max-w-3xl">Why clients stay with us.</h2>
          </Reveal>

          <div className="mt-14 md:mt-20 grid gap-4 lg:grid-cols-6 lg:auto-rows-[minmax(260px,auto)]">
            {/* Feature: advice is free */}
            <Reveal className="media-zoom relative overflow-hidden rounded-[24px] bg-ink text-white min-h-[420px] lg:col-span-3 lg:row-span-2">
              <img src={stillFamily} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="glass-dark absolute left-4 right-4 bottom-4 md:left-6 md:right-6 md:bottom-6 rounded-2xl p-6 md:p-8">
                <h3 className="text-3xl md:text-4xl font-semibold tracking-[-0.04em]">Our advice is free.</h3>
                <p className="mt-3 text-white/80 leading-relaxed max-w-md">
                  Comparisons, consultations and claim support cost you nothing.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="rounded-[24px] bg-paper p-8 md:p-10 lg:col-span-3 flex flex-col">
              <FileCheck2 size={26} strokeWidth={1.5} className="text-gold-deep" />
              <h3 className="mt-auto pt-10 text-2xl md:text-3xl font-semibold tracking-[-0.03em]">Claims, handled end to end.</h3>
              <p className="mt-3 text-slate2 leading-relaxed max-w-md">We prepare the paperwork, coordinate with the insurer directly and keep you updated until settlement.</p>
            </Reveal>

            <Reveal delay={0.1} className="rounded-[24px] bg-ink text-white p-8 md:p-10 lg:col-span-3 flex flex-col">
              <ShieldCheck size={26} strokeWidth={1.5} className="text-gold-light" />
              <p className="mt-auto pt-10 display text-6xl md:text-7xl text-gold-light">
                <CountUp value={STATS.hospitals} suffix="+" />
              </p>
              <p className="mt-3 text-white/75 leading-relaxed">network hospitals offering cashless treatment with our partner health plans.</p>
            </Reveal>

            <Reveal className="rounded-[24px] bg-paper p-8 lg:col-span-2 flex flex-col">
              <MessageCircle size={24} strokeWidth={1.5} className="text-gold-deep" />
              <h3 className="mt-auto pt-10 text-xl md:text-2xl font-semibold tracking-[-0.03em]">Renew on WhatsApp.</h3>
              <p className="mt-2 text-slate2 leading-relaxed">Send a photo of your current policy. We'll compare renewal options across insurers.</p>
            </Reveal>

            <Reveal delay={0.05} className="rounded-[24px] bg-paper p-8 lg:col-span-2 flex flex-col">
              <SlidersHorizontal size={24} strokeWidth={1.5} className="text-gold-deep" />
              <h3 className="mt-auto pt-10 text-xl md:text-2xl font-semibold tracking-[-0.03em]">Cover, tailored.</h3>
              <p className="mt-2 text-slate2 leading-relaxed">Add riders like critical illness, zero depreciation, personal accident or hospital daily cash.</p>
            </Reveal>

            <Reveal delay={0.1} className="rounded-[24px] border border-line p-8 lg:col-span-2 flex flex-col">
              <BadgeCheck size={24} strokeWidth={1.5} className="text-gold-deep" />
              <h3 className="mt-auto pt-10 text-xl md:text-2xl font-semibold tracking-[-0.03em]">Registered and verified.</h3>
              <dl className="mt-3 space-y-1 text-[15px] text-slate2">
                <div className="flex gap-2"><dt>GSTIN</dt><dd className="text-ink tabular">{GSTIN}</dd></div>
                <div className="flex gap-2"><dt>MSME</dt><dd className="text-ink tabular break-all">{MSME}</dd></div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= CLIENT VOICES ================= */}
      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-36">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <p className="flex items-center gap-3 text-[15px] text-slate2">
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={15} className="fill-gold text-gold" />)}
              </span>
              Rated {STATS.rating} out of 5 by our clients
            </p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => step(-1)} className="w-11 h-11 rounded-full border border-ink/15 flex items-center justify-center hover:border-ink transition-colors" aria-label="Previous review">
                <ArrowLeft size={18} />
              </button>
              <button type="button" onClick={() => step(1)} className="w-11 h-11 rounded-full border border-ink/15 flex items-center justify-center hover:border-ink transition-colors" aria-label="Next review">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <figure key={quote} className="mt-12 page-enter" aria-live="polite">
            <blockquote className="display !font-medium text-[clamp(2rem,4.6vw,4.25rem)] !leading-[1.08] max-w-5xl">
              “{t.text}”
            </blockquote>
            <figcaption className="mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-lg font-semibold">{t.name}</span>
              <span className="text-slate2">{t.role}, {t.service.toLowerCase()}</span>
            </figcaption>
          </figure>

          <div className="mt-12 flex items-center justify-between gap-6">
            <div className="flex gap-2" role="group" aria-label="Choose review">
              {TESTIMONIALS.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => setQuote(i)}
                  aria-label={`Review from ${r.name}`}
                  aria-current={i === quote ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === quote ? "w-10 bg-ink" : "w-4 bg-ink/20 hover:bg-ink/40"}`}
                />
              ))}
            </div>
            <Link to="/testimonials" className="link-arrow text-[15px]">
              All client stories <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's find the right cover for you."
        text={`Talk to an advisor today, free of charge. ${HOURS}.`}
      />

    </div>
  );
}
