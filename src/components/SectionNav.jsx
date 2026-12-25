import { useEffect, useState } from "react";
import { scrollToTarget } from "../lib/smoothScroll";

// Frosted-glass sub-menu that sticks under the main header and highlights
// the section currently on screen.
export default function SectionNav({ items }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  const go = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) scrollToTarget(el);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      aria-label="Services"
      className="sticky top-[72px] z-40 bg-ink/80 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/10 text-white"
    >
      <ul className="max-w-[1320px] mx-auto px-5 md:px-8 flex gap-1 overflow-x-auto no-scrollbar py-2.5">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`block px-4 py-2 rounded-full text-[14px] font-medium whitespace-nowrap transition-colors ${
                  isActive ? "bg-white text-ink" : "text-white/65 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
