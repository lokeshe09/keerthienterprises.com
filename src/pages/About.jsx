import { Shield, Sparkles, Handshake, Award, Phone } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import trustedPartners from "../assets/trusted_partners.webp";
import logo from "../assets/logo-mark.webp";
import stillFamily from "../assets/still-family.webp";

export default function About() {
  useSEO({
    title: "About Us | Why Choose Keerthi Enterprises India",
    description: "Know why Keerthi Enterprises is India's most trusted insurance broking company with decades of experience. Advisors with 10+ years of experience, 10,000+ happy clients with 100% trust.",
    canonical: "/about",
  });

  const features = [
    { title: "Personalized Service", desc: "Understanding your unique family & business needs.", icon: Shield },
    { title: "Fast Claim Support", desc: "Dedicated assistance throughout the claim settlement.", icon: Sparkles },
    { title: "Strong Partnerships", desc: "Collaborating with LIC, Star Health, ICICI & TATA AIG.", icon: Handshake },
    { title: "Expert Guidance", desc: "Professional advisors with 10+ years of experience navigating complex terms.", icon: Award }
  ];

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Our Story"
        subtitle="India's 100% Trusted Partner with Decades of Experience"
        image={stillFamily}
        position="center 35%"
      />

      {/* STATEMENT */}
      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <img src={logo} alt="Keerthi Enterprises" className="w-48 h-48 md:w-72 md:h-72 object-contain" />
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">Commitment to Excellence</h2>
            <p className="mt-8 text-xl md:text-2xl text-slate2 leading-relaxed max-w-3xl">
              With decades of experience, Keerthi Enterprises has been India's trusted insurance broking partner, helping thousands of families and businesses across the nation protect what matters most. We believe in transparency and personalized care.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES — ruled grid, no cards */}
      <section className="bg-white border-y border-line">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="bg-white py-12 md:py-16 px-2 sm:px-8">
                  <Icon size={22} strokeWidth={1.5} className="text-gold-deep" />
                  <h3 className="font-display text-2xl md:text-[28px] mt-8 leading-tight">{f.title}</h3>
                  <p className="text-[15px] text-slate2 leading-relaxed mt-4 max-w-[260px]">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RECOGNITION + CREDENTIALS */}
      <section className="bg-ink text-white">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="text-xs text-white/50 tracking-[0.2em] uppercase">Recognition & Trust</h3>
            <dl className="mt-10 border-t border-white/15">
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-8 border-b border-white/15">
                <dt className="order-2 text-base md:text-lg text-white/70">Happy Clients</dt>
                <dd className="order-1 font-display text-5xl sm:text-6xl xl:text-7xl text-gold-light leading-none">10,000+</dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-8 border-b border-white/15">
                <dt className="order-2 text-base md:text-lg text-white/70">Experience Experts</dt>
                <dd className="order-1 font-display text-5xl sm:text-6xl xl:text-7xl text-gold-light leading-none">10+ Years</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 lg:pl-12 lg:border-l border-white/15">
            <h2 className="text-xs text-white/50 tracking-[0.2em] uppercase">Verified Credentials</h2>
            <dl className="mt-10 border-t border-white/15">
              <div className="py-8 border-b border-white/15">
                <dt className="text-sm text-white/60">GSTIN Registered</dt>
                <dd className="mt-3 font-sans text-xl md:text-2xl font-semibold tracking-[0.08em] tabular-nums break-all">36AMZPL3954H1ZC</dd>
              </div>
              <div className="py-8 border-b border-white/15">
                <dt className="text-sm text-white/60">MSME Certified</dt>
                <dd className="mt-3 font-sans text-xl md:text-2xl font-semibold tracking-[0.08em] tabular-nums break-all">UDYAM-TS-02-0029886</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid gap-14 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <h3 className="font-display text-5xl md:text-7xl leading-[0.95]">Our Insurance Partners</h3>
            <p className="mt-8 text-xl text-slate2 leading-relaxed max-w-md">
              Working with 20+ Leading Insurance Companies in India
            </p>
            <a href="tel:+916309832224" className="btn btn-ink mt-10">
              <Phone size={17} /> Speak with an Expert
            </a>
          </div>
          <figure className="lg:col-span-6 max-w-[460px] w-full mx-auto lg:mr-0">
            <img
              src={trustedPartners}
              alt="Keerthi Enterprises Insurance Partners - LIC, Star Health, TATA AIG, ICICI Lombard"
              className="w-full h-auto border border-line rounded-md bg-white"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
    </div>
  );
}
