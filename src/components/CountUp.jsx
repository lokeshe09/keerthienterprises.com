import { useEffect, useRef, useState } from "react";
import useInView, { prefersReducedMotion } from "../hooks/useInView";

// Counts from 0 to `value` once, when it scrolls into view.
// The final number is always present for screen readers and no-JS/reduced-motion users.
export default function CountUp({ value, decimals = 0, suffix = "", duration = 1800, className = "" }) {
  const ref = useRef(null);
  const visible = useInView(ref, { threshold: 0.4 });
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? value : 0));

  useEffect(() => {
    if (!visible || prefersReducedMotion()) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4); // ease-out quart
      setShown(value * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, value, duration]);

  const format = (n) =>
    n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  return (
    <span ref={ref} className={`tabular ${className}`}>
      <span aria-hidden="true">
        {format(shown)}
        {suffix}
      </span>
      <span className="sr-only">
        {format(value)}
        {suffix}
      </span>
    </span>
  );
}
