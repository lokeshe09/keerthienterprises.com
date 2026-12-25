import useOpenStatus from "../hooks/useOpenStatus";

// Live office status, e.g. "Open now, until 6:30 PM" with a pulsing green dot.
export default function OpenBadge({ className = "", tone = "dark" }) {
  const { open, label } = useOpenStatus();
  const text = tone === "dark" ? "text-white/75" : "text-slate2";
  return (
    <span className={`inline-flex items-center gap-2 text-sm ${text} ${className}`}>
      <span className="relative flex h-2 w-2" aria-hidden="true">
        {open && <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-emerald-400" : "bg-amber-400"}`} />
      </span>
      {label}
    </span>
  );
}
