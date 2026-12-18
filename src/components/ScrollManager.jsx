import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// On every page change: jump straight to the top (no visible scrolling),
// or glide to the #section in the URL (e.g. /services#motor-insurance)
// once that page has rendered.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const frame = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
