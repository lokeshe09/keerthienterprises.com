import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import LoopVideo from "./LoopVideo";
import Reveal from "./Reveal";
import { waLink } from "../data/site";

// One insurance line on the Services page, laid out like a product page:
// name and promise, a cinematic clip, then a four-column spec row.
const tones = {
  white: { section: "bg-white text-ink", muted: "text-slate2", rule: "border-ink/10", accent: "text-gold-deep", ghost: "btn-line-dark" },
  paper: { section: "bg-paper text-ink", muted: "text-slate2", rule: "border-ink/10", accent: "text-gold-deep", ghost: "btn-line-dark" },
  ink: { section: "bg-ink text-white", muted: "text-white/60", rule: "border-white/15", accent: "text-gold-light", ghost: "btn-line-light" },
};

export default function ServiceShell({ service, tone = "white" }) {
  const t = tones[tone];
  return (
    <div className={t.section}>
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className={`text-sm font-medium ${t.accent}`}>{service.kicker}</p>
            <h2 className="display text-[clamp(2.75rem,6.5vw,6rem)] mt-4">{service.name}</h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:pb-2">
            <p className={`text-lg md:text-xl leading-relaxed ${t.muted}`}>{service.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className={tone === "ink" ? "btn btn-gold" : "btn btn-ink"}>
                Get a quote <ArrowRight size={17} className="arrow" />
              </Link>
              <a
                href={waLink(`Hi Keerthi Enterprises, I'd like a quote for ${service.name.toLowerCase()}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${t.ghost}`}
              >
                <MessageCircle size={16} /> Enquire on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12 md:mt-16">
          <div className="media-zoom relative overflow-hidden rounded-[20px] md:rounded-[28px] aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2.2/1] bg-navy">
            <LoopVideo src={service.video} poster={service.poster} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: service.pos }} />
          </div>
        </Reveal>

        <ul className="mt-12 md:mt-16 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {service.points.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.06} className={`pt-6 border-t ${t.rule} sm:pr-8`}>
              <h3 className="text-xl font-semibold tracking-[-0.02em]">{p.title}</h3>
              <p className={`mt-2 ${t.muted}`}>{p.desc}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
