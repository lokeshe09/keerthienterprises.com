// Endless, slow horizontal strip. The list is rendered twice so the loop is seamless;
// the copy is hidden from screen readers. Pauses on hover; static for reduced motion.
export default function Marquee({ items, className = "", itemClassName = "" }) {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className={`flex items-center ${itemClassName}`}>
          {item}
          <span className="mx-8 md:mx-12 h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
