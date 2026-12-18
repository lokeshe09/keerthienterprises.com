import { Phone } from "lucide-react";
import LoopVideo from "./LoopVideo";

// One insurance line on the Services page, laid out like a magazine spread:
// the clip runs out to the screen edge on one side, the details sit on the other.
const tones = {
  paper: { section: "bg-paper text-ink", muted: "text-slate2", rule: "border-ink/15", accent: "text-gold-deep", link: "text-ink hover:text-gold-deep" },
  white: { section: "bg-white text-ink", muted: "text-slate2", rule: "border-ink/15", accent: "text-gold-deep", link: "text-ink hover:text-gold-deep" },
  ink: { section: "bg-ink text-white", muted: "text-white/65", rule: "border-white/15", accent: "text-gold-light", link: "text-white hover:text-gold-light" },
};

export default function ServiceShell({ badge, title, photo, video, photoPos = "center", items = [], cta, reverse = false, tone = "paper" }) {
  const t = tones[tone];
  return (
    <div className={`${t.section} bleed-x`}>
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-16 md:py-24 lg:py-0 grid gap-12 lg:gap-20 lg:grid-cols-12 items-center">
        {/* Clip — bleeds to the screen edge on wide screens */}
        <div className={`lg:col-span-7 lg:py-0 ${reverse ? "lg:order-2" : ""}`}>
          <div
            className={`photo-zoom relative overflow-hidden rounded-md lg:rounded-none bg-navy aspect-[4/3] lg:aspect-auto lg:h-[min(78vh,720px)] ${
              reverse ? "bleed-right" : "bleed-left"
            }`}
          >
            {video ? (
              <LoopVideo src={video} poster={photo} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: photoPos }} />
            ) : (
              <img src={photo} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: photoPos }} />
            )}
            <div className={`absolute inset-0 pointer-events-none ${tone === "ink" ? "bg-gradient-to-t from-ink/40 to-transparent" : "bg-gradient-to-t from-black/15 to-transparent"}`} />
          </div>
        </div>

        {/* Details */}
        <div className={`lg:col-span-5 lg:py-24 ${reverse ? "lg:order-1" : ""}`}>
          <p className={`text-xs tracking-[0.24em] uppercase ${t.accent}`}>{badge}</p>
          <h2 className="font-display text-[44px] min-[400px]:text-[52px] md:text-6xl xl:text-7xl leading-[0.95] mt-5">{title}</h2>

          {items.length > 0 && (
            <ul className={`mt-10 border-t ${t.rule}`}>
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className={`flex items-center gap-4 py-4 border-b ${t.rule}`}>
                    {Icon && <Icon size={18} strokeWidth={1.6} className={t.accent} />}
                    <span className="text-[17px] font-medium">{item.title}</span>
                    {item.desc && <span className={`ml-auto text-sm text-right ${t.muted}`}>{item.desc}</span>}
                  </li>
                );
              })}
            </ul>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            {cta}
            <a href="tel:+916309832224" className={`inline-flex items-center gap-2 text-[15px] font-semibold tabular transition-colors ${t.link}`}>
              <Phone size={15} className={t.accent} /> +91 63098 32224
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
