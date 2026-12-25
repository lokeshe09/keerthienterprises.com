import { useEffect, useState } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);

// True once the element has scrolled into view (or always, if `once` is false
// it tracks visibility both ways). Falls back to "visible" without IntersectionObserver.
export default function useInView(ref, { threshold = 0.15, rootMargin = "0px 0px -8% 0px", once = true } = {}) {
  const [inView, setInView] = useState(
    () => typeof window === "undefined" || !("IntersectionObserver" in window) || prefersReducedMotion()
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || prefersReducedMotion()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin, once]);

  return inView;
}
