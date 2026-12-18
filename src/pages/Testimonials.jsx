import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import stillFamily from "../assets/still-family.webp";
import heroPoster from "../assets/hero-poster.jpg";

function Stars({ size = 14 }) {
  return (
    <div className="flex gap-1" role="img" aria-label="5 out of 5 stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} size={size} className="fill-gold text-gold" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  useSEO({
    title: "Customer Reviews | Trusted Insurance Agency India",
    description: "Read real stories from 10,000+ happy clients. 100% Trust & 4.9/5 average rating for Keerthi Enterprises.",
    canonical: "/testimonials",
  });

  const testimonials = [
    { name: "RAJESH KUMAR", role: "BUSINESS OWNER", text: "Excellent guidance for group health insurance. Smooth onboarding and fast claims.", service: "GROUP HEALTH" },
    { name: "PRIYA SHARMA", role: "ENGINEER", text: "Responsive team. Helped me choose the perfect family floater plan for my parents.", service: "FAMILY HEALTH" },
    { name: "JOSHUA", role: "ENTREPRENEUR", text: "Professional and reliable. Handled my car insurance claim quickly and efficiently.", service: "CAR INSURANCE" },
    { name: "SUNITHA REDDY", role: "TEACHER", text: "Made senior citizen health insurance simple. Remarkable patience in explaining terms.", service: "SENIOR HEALTH" }
  ];
  const [featured, ...rest] = testimonials;

  const stats = [
    { value: "4.9", label: "Rating" },
    { value: "1K+", label: "Client" },
    { value: "98%", label: "Trust" },
  ];

  return (
    <div className="flex flex-col">
      <PageHeader title="Wall of Love" image={stillFamily} position="center 40%">
        <p className="text-[15px] text-white/85">100% Trust | 10000+ Verified Users</p>
        <dl className="mt-5 pt-5 border-t border-white/15 grid grid-cols-3 gap-4 tabular">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-xs text-white/60 mt-1">{s.label}</dt>
              <dd className="font-display text-4xl text-gold-light leading-none">{s.value}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      {/* FEATURED REVIEW */}
      <section className="bg-paper">
        <figure className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-10 lg:col-start-2 border-l-2 border-gold pl-6 md:pl-12">
            <Stars size={16} />
            <blockquote className="font-display text-4xl md:text-6xl leading-[1.1] mt-8 max-w-5xl">
              "{featured.text}"
            </blockquote>
            <figcaption className="mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-[15px] font-semibold tracking-[0.12em]">{featured.name}</span>
              <span className="text-sm text-slate2">{featured.role} • {featured.service}</span>
            </figcaption>
          </div>
        </figure>
      </section>

      {/* OTHER REVIEWS — columns with rules */}
      <section className="bg-white border-y border-line">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line">
          {rest.map((t) => (
            <figure key={t.name} className="py-14 md:py-20 md:px-10 first:md:pl-0 last:md:pr-0 flex flex-col">
              <Stars />
              <blockquote className="font-display text-2xl md:text-[28px] leading-snug mt-6 flex-grow">
                "{t.text}"
              </blockquote>
              <figcaption className="mt-10 pt-6 border-t border-line">
                <span className="block text-sm font-semibold tracking-[0.12em]">{t.name}</span>
                <span className="block text-sm text-slate2 mt-1">{t.role} • {t.service}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA over photo */}
      <section className="relative overflow-hidden bg-ink text-white">
        <img src={heroPoster} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32 flex justify-end">
          <div className="glass-dark rounded-md p-8 md:p-12 max-w-xl">
            <h3 className="font-display text-5xl md:text-6xl">Ready to Join?</h3>
            <p className="mt-4 text-lg text-white/80">Join the elite club of protected families across India.</p>
            <Link to="/contact" className="btn btn-gold mt-8">
              Start Your Journey <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
