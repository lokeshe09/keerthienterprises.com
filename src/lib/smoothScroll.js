import Lenis from "lenis";
import { prefersReducedMotion } from "../hooks/useInView";

// One shared smooth-scroll instance for the whole site (inertia scrolling,
// like most award-winning sites). Skipped entirely for reduced-motion users;
// every helper below falls back to native scrolling.
let lenis = null;

export function initSmoothScroll() {
  if (lenis || typeof window === "undefined" || prefersReducedMotion()) return () => {};
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  let id = requestAnimationFrame(function raf(time) {
    lenis?.raf(time);
    id = requestAnimationFrame(raf);
  });
  return () => {
    cancelAnimationFrame(id);
    lenis?.destroy();
    lenis = null;
  };
}

// Offset that keeps a target clear of the fixed header (uses the element's scroll-margin-top).
const marginOf = (el) => (el instanceof Element ? parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0);

export function scrollToTarget(target, { immediate = false } = {}) {
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (lenis) {
    lenis.scrollTo(el ?? target, { offset: -marginOf(el), immediate, force: true });
    return;
  }
  const behavior = immediate || prefersReducedMotion() ? "auto" : "smooth";
  if (typeof target === "number") window.scrollTo({ top: target, behavior });
  else el?.scrollIntoView({ behavior });
}

// Freeze / release page scrolling (e.g. while the full-screen menu is open).
export function pauseScroll() {
  lenis?.stop();
}
export function resumeScroll() {
  lenis?.start();
}
