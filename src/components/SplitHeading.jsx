import { useRef } from "react";
import useInView from "../hooks/useInView";

// Headline whose lines slide up from behind a mask, one after another,
// when it scrolls into view (or immediately with `onMount`).
export default function SplitHeading({ as = "h2", lines, className = "", delay = 0, stagger = 0.09, onMount = false }) {
  const Tag = as;
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.3 });
  const visible = onMount || inView;
  return (
    <Tag ref={ref} className={`${className} ${visible ? "is-visible" : ""}`} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask" aria-hidden="true">
          <span className="line-inner" style={{ "--d": `${delay + i * stagger}s` }}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
