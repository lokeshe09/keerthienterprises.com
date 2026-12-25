import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import LoopVideo from "./LoopVideo";
import Reveal from "./Reveal";
import { SERVICES } from "../data/site";
import { prefersReducedMotion } from "../hooks/useInView";

// Desktop: the section pins while you scroll and the four services take turns,
// each with its own footage. Phones/tablets: a simple stack of cards.
export default function ServicesScrolly() {
  const sectionRef = useRef(null);
  const barRefs = useRef([]);
  const [active, setActive] = useState(0);
  const n = SERVICES.length;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = sectionRef.current;
      if (!el || el.offsetParent === null) return; // hidden on small screens
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      const idx = Math.min(n - 1, Math.floor(p * n));
      setActive((prev) => (prev === idx ? prev : idx));
      // Per-service progress bars
      barRefs.current.forEach((bar, i) => {
        if (!bar) return;
        const local = Math.min(1, Math.max(0, p * n - i));
        bar.style.transform = `scaleX(${local})`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [n]);

  // Clicking a service scrolls to its slice of the pinned section.
  const goTo = (i) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (total * (i + 0.15)) / n, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const current = SERVICES[active];

  return (
    <>
      {/* ---------- Desktop: pinned scrollytelling ---------- */}
      <section ref={sectionRef} className="relative hidden lg:block bg-ink text-white" style={{ height: `${n * 85 + 15}vh` }} aria-label="Our insurance services">
        <div className="sticky top-0 h-screen pt-[72px] flex items-center">
          <div className="max-w-[1320px] w-full mx-auto px-8 grid grid-cols-12 gap-12 items-center">
            <div className="col-span-5">
              <h2 className="display text-[clamp(2.5rem,3.6vw,3.75rem)]">One advisor for every kind of cover.</h2>

              <ul className="mt-10">
                {SERVICES.map((s, i) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      aria-current={i === active ? "true" : undefined}
                      onClick={() => goTo(i)}
                      className={`w-full text-left py-2.5 text-xl xl:text-2xl font-medium tracking-[-0.02em] transition-colors duration-500 ${
                        i === active ? "text-white" : "text-white/30 hover:text-white/60"
                      }`}
                    >
                      {s.name}
                      <span className="block mt-3 h-px w-full bg-white/10 overflow-hidden">
                        <span ref={(el) => (barRefs.current[i] = el)} className="block h-full bg-gold origin-left" style={{ transform: "scaleX(0)" }} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              <div key={current.id} className="mt-8 page-enter min-h-[130px]">
                <p className="text-lg text-white/70 leading-relaxed max-w-md">{current.summary}</p>
                <Link to={`/services#${current.id}`} className="link-arrow mt-6 text-gold-light">
                  Explore {current.name.toLowerCase()} <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="col-span-7">
              <div className="relative h-[min(72vh,700px)] rounded-[28px] overflow-hidden bg-navy">
                {SERVICES.map((s, i) => (
                  <div
                    key={s.id}
                    className={`absolute inset-0 transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
                    aria-hidden={i !== active}
                  >
                    <LoopVideo src={s.video} poster={s.poster} playing={i === active} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: s.pos }} />
                  </div>
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                <div key={`cap-${current.id}`} className="glass-dark absolute left-6 bottom-6 right-6 sm:right-auto rounded-2xl px-5 py-4 page-enter">
                  <p className="text-xs text-white/60">{current.kicker}</p>
                  <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-medium">
                    {current.points.map((p) => (
                      <li key={p.title}>{p.title}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Phones & tablets: stacked ---------- */}
      <section className="lg:hidden bg-ink text-white px-5 md:px-8 py-20" aria-label="Our insurance services">
        <Reveal>
          <h2 className="display text-[clamp(2.5rem,8vw,3.75rem)]">One advisor for every kind of cover.</h2>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {SERVICES.map((s) => (
            <Reveal key={s.id}>
              <Link to={`/services#${s.id}`} className="group block">
                <div className="media-zoom relative aspect-[4/3] rounded-[20px] overflow-hidden bg-navy">
                  <LoopVideo src={s.video} poster={s.poster} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: s.pos }} />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] flex items-center justify-between">
                  {s.name}
                  <ArrowRight size={20} className="text-gold-light transition-transform group-hover:translate-x-1" />
                </h3>
                <p className="mt-2 text-white/65 leading-relaxed">{s.summary}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
