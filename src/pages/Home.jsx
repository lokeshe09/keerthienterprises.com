import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, ArrowLeft, Star, BadgeCheck, Wallet, SlidersHorizontal } from "lucide-react";
import useSEO from "../hooks/useSEO";
import { prefersReducedMotion } from "../hooks/useInView";
import LoopVideo from "../components/LoopVideo";
import Reveal from "../components/Reveal";
import SplitHeading from "../components/SplitHeading";
import CountUp from "../components/CountUp";
import Marquee from "../components/Marquee";
import QuoteStarter from "../components/QuoteStarter";
import OpenBadge from "../components/OpenBadge";
import ServicesScrolly from "../components/ServicesScrolly";
import CoverEstimator from "../components/CoverEstimator";
import CtaBand from "../components/CtaBand";
import { ComparisonMock, ChatMock, ClaimMock } from "../components/ProductMocks";
import heroVideo from "../assets/hero-video.mp4";
import heroPoster from "../assets/hero-poster.jpg";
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

  // ---- Hero footage settles into a rounded panel as you scroll away ----
  const mediaRef = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9)));
      if (mediaRef.current) {
        mediaRef.current.style.transform = `scale(${1 - 0.05 * p})`;
        mediaRef.current.style.borderRadius = `${32 * p}px`;
        mediaRef.current.style.opacity = String(1 - 0.35 * p);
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

  // ---- Client voices carousel ----
  const [quote, setQuote] = useState(0);
  const t = TESTIMONIALS[quote];
  const step = (d) => setQuote((q) => (q + d + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <div className="flex flex-col">
      {/* ================= HERO ================= */}
      <section className="relative min-h-[100svh] bg-ink text-white overflow-hidden flex">
        <div ref={mediaRef} className="absolute inset-0 overflow-hidden will-change-transform origin-top" aria-hidden="true">
          <LoopVideo src={heroVideo} poster={heroPoster} eager className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/30 to-ink/10" />
        </div>

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 md:px-8 pt-32 pb-14 md:pb-20 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <OpenBadge className="rise" />
            <SplitHeading
              as="h1"
              onMount
              delay={0.15}
              lines={["Protect what", "matters most."]}
              className="display text-[clamp(3.1rem,8.2vw,8.25rem)] mt-6"
            />
            <p className="rise mt-8 text-lg md:text-xl text-white/80 leading-relaxed max-w-xl" style={{ "--d": "0.45s" }}>
              Life, health, motor and business insurance from India's leading insurers. Compared for you, set up for you, and supported at every claim.
            </p>
            <div className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ "--d": "0.55s" }}>
              <a href={TEL} className="btn btn-line-light tabular">
                <Phone size={16} /> {PHONE}
              </a>
              <Link to="/services" className="link-arrow text-white/85 hover:text-white">
                Explore our services <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-4">
            <QuoteStarter className="rise" />
          </div>
        </div>
      </section>

      {/* ================= INSURERS (first proof point) ================= */}
      <section className="bg-ink text-white pb-16 md:pb-20 -mt-px">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
          <p className="pt-6 text-sm text-white/55">We compare and place plans with {STATS.insurers}+ insurers, including</p>
        </div>
        <Marquee
          items={INSURERS}
          className="mt-8"
          itemClassName="text-[clamp(1.75rem,3.6vw,3rem)] font-semibold tracking-[-0.04em] text-white/35 hover:text-white transition-colors"
        />
      </section>

      {/* ================= PRODUCT STORY ================= */}
      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-36">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SplitHeading
              lines={["Insurance, without", "the paperwork headache."]}
              className="lg:col-span-8 display text-[clamp(2.4rem,5vw,4.75rem)]"
            />
            <Reveal className="lg:col-span-4 lg:pb-2">
              <p className="text-lg text-slate2 leading-relaxed">
                From the first comparison to the final claim settlement, one team handles the details for you.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 md:mt-20 grid gap-5 lg:grid-cols-3">
            <Reveal className="rounded-[28px] bg-white p-6 md:p-8 flex flex-col">
              <h3 className="text-2xl font-semibold tracking-[-0.03em]">Compare, side by side.</h3>
              <p className="mt-2 text-slate2 leading-relaxed">We lay out plans from different insurers in one clear view, so the differences are obvious.</p>
              <div className="mt-8"><ComparisonMock /></div>
            </Reveal>
            <Reveal delay={0.08} className="rounded-[28px] bg-ink text-white p-6 md:p-8 flex flex-col">
              <h3 className="text-2xl font-semibold tracking-[-0.03em]">Renew on WhatsApp.</h3>
              <p className="mt-2 text-white/65 leading-relaxed">Send a photo of your current policy. We compare renewal options and reply in the same chat.</p>
              <div className="mt-8"><ChatMock /></div>
            </Reveal>
            <Reveal delay={0.16} className="rounded-[28px] bg-white p-6 md:p-8 flex flex-col">
              <h3 className="text-2xl font-semibold tracking-[-0.03em]">Claims, followed through.</h3>
              <p className="mt-2 text-slate2 leading-relaxed">We prepare the paperwork, coordinate with the insurer and keep you updated until it's settled.</p>
              <div className="mt-8"><ClaimMock /></div>
            </Reveal>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {[
              { icon: Wallet, title: "Our advice is free", text: "Comparisons, consultations and claim support carry no fees." },
              { icon: SlidersHorizontal, title: "Cover, tailored", text: "Riders like critical illness, zero depreciation and personal accident." },
              { icon: BadgeCheck, title: "Registered and verified", text: `GSTIN ${GSTIN} and MSME ${MSME}.` },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.title} delay={i * 0.06} className="rounded-[24px] border border-ink/10 p-6 md:p-7">
                  <Icon size={22} strokeWidth={1.5} className="text-gold-deep" />
                  <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em]">{f.title}</h3>
                  <p className="mt-1.5 text-[15px] text-slate2 leading-relaxed break-words">{f.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= NUMBERS ================= */}
      <section className="bg-white">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32">
          <SplitHeading
            lines={["Trusted by families and", "businesses across India."]}
            className="display text-[clamp(2.25rem,5vw,4.5rem)]"
          />
          <dl className="mt-16 md:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-y-12 border-t border-ink/10">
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

      {/* ================= FREE TOOL ================= */}
      <CoverEstimator />

      {/* ================= HOW WE WORK ================= */}
      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-36 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SplitHeading lines={["How we work."]} className="display text-[clamp(2.5rem,5vw,4.5rem)]" />
              <Reveal>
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

      {/* ================= CLIENT VOICES ================= */}
      <section className="bg-white">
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

      <CtaBand title="Let's find the right cover for you." text={`Talk to an advisor today, free of charge. ${HOURS}.`} />
    </div>
  );
}
