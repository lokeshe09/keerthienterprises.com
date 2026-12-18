import { Link } from "react-router-dom";
import { Phone, MapPin, Mail, Share2, ArrowRight, ArrowUpRight } from "lucide-react";
import useSEO from "../hooks/useSEO";
import trustedPartners from "../assets/trusted_partners.webp";
import claimsProcess from "../assets/claims_process.webp";
import heroVideo from "../assets/hero-video.mp4";
import heroPoster from "../assets/hero-poster.jpg";
import LoopVideo from "../components/LoopVideo";
import lifeVideo from "../assets/svc-life.mp4";
import lifePoster from "../assets/svc-life.webp";
import healthVideo from "../assets/svc-health.mp4";
import healthPoster from "../assets/svc-health.webp";
import motorVideo from "../assets/svc-motor.mp4";
import motorPoster from "../assets/svc-motor.webp";
import nonMotorVideo from "../assets/svc-nonmotor.mp4";
import nonMotorPoster from "../assets/svc-nonmotor.webp";

export default function Home() {
  useSEO({
    title: "India's Trusted Insurance Broker | Keerthi Enterprises",
    description:
      "Keerthi Enterprises - India's #1 trusted insurance broking company with decades of experience. 100% Trust & Expert guidance for Life, Health, Motor & Non-Motor Insurance. 10,000+ happy customers.",
    canonical: "/",
  });

  const stats = [
    { label: "Of Experiences", value: "Decades" },
    { label: "Experience Experts", value: "10+ Years" },
    { label: "Coverage", value: "Pan India" },
    { label: "Happy Customers", value: "Ten Thousands of" },
    { label: "Claim Assistance", value: "End-To-End" },
    { label: "Trusted Partners", value: "Top Insurers" },
  ];
  const [leadStat, ...otherStats] = stats;

  const services = [
    { title: "Life Insurance", desc: "Term, Whole Life & ULIPs", link: "/services#life-insurance", image: lifePoster, video: lifeVideo, tile: "lg:col-span-7 h-[420px] lg:h-[560px]", pos: "center center" },
    { title: "Health Insurance", desc: "Family Floater & Cashless", link: "/services#health-insurance", image: healthPoster, video: healthVideo, tile: "lg:col-span-5 h-[420px] lg:h-[560px]", pos: "45% center" },
    { title: "Motor Insurance", desc: "Car & Bike, 24/7 Support", link: "/services#motor-insurance", image: motorPoster, video: motorVideo, tile: "lg:col-span-5 h-[380px] lg:h-[420px]", pos: "40% center" },
    { title: "Non-Motor Insurance", desc: "Property, Fire & Cargo", link: "/services#non-motor-insurance", image: nonMotorPoster, video: nonMotorVideo, tile: "lg:col-span-7 h-[380px] lg:h-[420px]", pos: "center center" },
  ];

  return (
    <div className="flex flex-col">
      {/* ================= HERO ================= */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-ink text-white">
        <div className="absolute inset-0" aria-hidden="true">
          <LoopVideo src={heroVideo} poster={heroPoster} eager className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/20 to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 md:px-8 pt-40 pb-12 md:pb-16 grid gap-12 xl:grid-cols-[1fr_340px] xl:items-end">
          <div>
            <p className="rise text-[12px] md:text-[13px] text-gold-light tracking-[0.32em] uppercase">
              Insurance Broking Services
            </p>
            <h1 className="rise font-display text-[46px] leading-[0.95] min-[400px]:text-[56px] sm:text-[80px] md:text-[96px] xl:text-[112px] 2xl:text-[124px] sm:leading-[0.92] mt-5" style={{ "--d": "0.08s" }}>
              Keerthi<br />Enterprises
            </h1>
            <p className="rise mt-7 text-lg md:text-xl text-white/80 max-w-md leading-relaxed" style={{ "--d": "0.18s" }}>
              India's 100% Trusted Partner with Decades of Experience
            </p>

            <div className="rise mt-10 flex flex-wrap gap-3" style={{ "--d": "0.28s" }}>
              <a href="tel:+916309832224" className="btn btn-gold">
                <Phone size={17} /> Call
              </a>
              <a
                href="https://www.google.com/maps/place/17%C2%B028'13.0%22N+78%C2%B033'58.7%22E"
                target="_blank"
                rel="noreferrer"
                className="btn btn-line-light"
              >
                <MapPin size={17} /> Direction
              </a>
              <a href="mailto:keerthienterpriseshyd1972@gmail.com" className="btn btn-line-light">
                <Mail size={17} /> Mail
              </a>
              {typeof navigator !== "undefined" && navigator.share && (
                <button
                  onClick={() => navigator.share({ title: 'Keerthi Enterprises', url: window.location.href }).catch(() => {})}
                  className="btn btn-line-light"
                >
                  <Share2 size={17} /> Share
                </button>
              )}
            </div>
          </div>

          {/* Credentials plate */}
          <dl className="rise glass-dark rounded-md divide-y divide-white/15 text-sm max-w-md xl:max-w-none" style={{ "--d": "0.4s" }}>
            <div className="px-5 py-4">
              <dt className="text-[11px] text-white/55 tracking-[0.16em] uppercase">Official Support</dt>
              <dd className="mt-1 text-white">Mon - Sat: 10:00 AM - 6:30 PM</dd>
            </div>
            <div className="px-5 py-4">
              <dt className="text-[11px] text-white/55 tracking-[0.16em] uppercase">GSTIN Registered</dt>
              <dd className="mt-1 text-white tabular">36AMZPL3954H1ZC</dd>
            </div>
            <div className="px-5 py-4">
              <dt className="text-[11px] text-white/55 tracking-[0.16em] uppercase">MSME Certified</dt>
              <dd className="mt-1 text-white tabular">UDYAM-TS-02-0029886</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ================= FACTS ================= */}
      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-display text-[68px] min-[400px]:text-[80px] sm:text-[112px] xl:text-[132px] leading-[0.85] text-ink">{leadStat.value}</p>
            <p className="mt-5 text-lg text-slate2">{leadStat.label}</p>
          </div>
          <dl className="lg:col-span-6 border-t border-ink/15">
            {otherStats.map((stat) => (
              <div key={stat.label} className="flex items-baseline justify-between gap-6 py-5 border-b border-ink/15">
                <dt className="text-[15px] text-slate2">{stat.label}</dt>
                <dd className="font-display text-2xl md:text-4xl text-ink text-right">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="bg-ink text-white">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <h2 className="font-display text-5xl md:text-7xl">Our Services</h2>
            <Link to="/services" className="link-arrow text-gold-light">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {services.map((service) => (
              <Link
                key={service.title}
                to={service.link}
                className={`photo-zoom group relative overflow-hidden rounded-md bg-navy ${service.tile}`}
              >
                <LoopVideo
                  src={service.video}
                  poster={service.image}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: service.pos }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <div className="glass-dark absolute left-4 right-4 bottom-4 sm:right-auto sm:min-w-[320px] rounded-md p-5 flex items-end justify-between gap-6">
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl">{service.title}</h3>
                    <p className="text-sm text-white/75 mt-1">{service.desc}</p>
                  </div>
                  <span className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:border-gold group-hover:text-ink transition-colors">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid gap-14 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 lg:pr-8">
            <h2 className="font-display text-5xl md:text-7xl text-ink leading-[0.95]">Hassle-Free Process</h2>
            <p className="mt-10 pl-6 border-l-2 border-gold text-xl md:text-2xl text-slate2 leading-relaxed max-w-md">
              Transparent. Quick. Reliable Settlement Assistance.
            </p>
          </div>
          <figure className="lg:col-span-6 relative max-w-[460px] w-full mx-auto lg:mr-0">
            <div className="absolute -inset-3 md:-inset-5 translate-x-5 translate-y-5 md:translate-x-8 md:translate-y-8 border border-gold/60 rounded-md" aria-hidden="true" />
            <div className="relative bg-white p-3 rounded-md shadow-[0_30px_60px_-30px_rgba(10,20,40,0.45)]">
              <img
                src={claimsProcess}
                alt="Keerthi Enterprises Insurance Process - Submission, Verification, Approval, Settlement"
                className="w-full h-auto rounded-sm"
                loading="lazy"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* ================= PARTNERS ================= */}
      <section className="bg-white border-t border-line">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid gap-14 lg:grid-cols-12 items-center">
          <figure className="lg:col-span-6 order-2 lg:order-1 max-w-[460px] w-full mx-auto lg:ml-0">
            <img
              src={trustedPartners}
              alt="Trusted Partners - LIC, Star Health, TATA AIG, ICICI Lombard"
              className="w-full h-auto border border-line rounded-md"
              loading="lazy"
            />
          </figure>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <h2 className="font-display text-5xl md:text-7xl text-ink leading-[0.95]">Our Insurance Partners</h2>
            <p className="mt-8 text-lg md:text-xl text-slate2 leading-relaxed max-w-md">
              We collaborate with top-tier insurance providers to bring you the best deals.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
