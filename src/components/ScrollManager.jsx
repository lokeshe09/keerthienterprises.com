import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToTarget } from "../lib/smoothScroll";

// On every page change: jump straight to the top (no visible scrolling),
// or glide to the #section in the URL (e.g. /services#motor-insurance)
// once that page has rendered.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Wait a frame so the new page (and its fade-in) is in the DOM.
      const frame = requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) scrollToTarget(el);
      });
      return () => cancelAnimationFrame(frame);
    }
    scrollToTarget(0, { immediate: true });
  }, [pathname, hash]);

  return null;
}
