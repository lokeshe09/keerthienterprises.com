import { useEffect, useState } from "react";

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
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      aria-label="Services"
      className="sticky top-[72px] z-40 bg-ink/75 backdrop-blur-xl backdrop-saturate-150 border-b border-white/10 text-white"
    >
      <ul className="max-w-[1320px] mx-auto px-5 md:px-8 flex gap-6 md:gap-10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative block py-4 text-[14px] font-medium transition-colors ${
                  isActive
                    ? "text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-gold"
                    : "text-white/55 hover:text-white"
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
