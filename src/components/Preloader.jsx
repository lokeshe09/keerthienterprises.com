import { useEffect, useState } from "react";
import logo from "../assets/logo-mark.webp";
import { prefersReducedMotion } from "../hooks/useInView";

const KEY = "ke-intro-seen";

// Short brand intro (crest + name) shown once per browser session.
export default function Preloader() {
  const [phase, setPhase] = useState(() => {
    try {
      if (prefersReducedMotion() || sessionStorage.getItem(KEY)) return "done";
    } catch {
      return "done";
    }
    return "show";
  });

  useEffect(() => {
    if (phase !== "show") return;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode: just show it */
    }
    const leave = setTimeout(() => setPhase("leave"), 1100);
    const done = setTimeout(() => setPhase("done"), 1900);
    return () => {
      clearTimeout(leave);
      clearTimeout(done);
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-ink text-white flex items-center justify-center transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "leave" ? "-translate-y-full" : ""
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center">
        <img src={logo} alt="" className="w-20 h-20 object-contain intro-crest" />
        <span className="line-mask mt-5">
          <span className="line-inner intro-word text-lg font-semibold tracking-[-0.02em]">Keerthi Enterprises</span>
        </span>
      </div>
    </div>
  );
}
