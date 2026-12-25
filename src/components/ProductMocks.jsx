import { useRef } from "react";
import { Check, Minus, FileText, CheckCheck } from "lucide-react";
import useInView from "../hooks/useInView";

// Interface-style illustrations of how the service works.
// They are clearly labelled as illustrations: no real plans, prices or clients.

function Tag({ children, dark = false }) {
  return (
    <span className={`text-[11px] font-medium rounded-full px-2.5 py-1 ${dark ? "bg-white/10 text-white/60" : "bg-ink/5 text-slate2"}`}>
      {children}
    </span>
  );
}

function Cell({ on }) {
  return on ? (
    <Check size={16} className="mx-auto text-emerald-600" aria-label="Included" />
  ) : (
    <Minus size={16} className="mx-auto text-ink/25" aria-label="Not included" />
  );
}

export function ComparisonMock() {
  const rows = [
    { label: "Cashless network hospitals", a: true, b: true, c: true },
    { label: "No room-rent limit", a: false, b: true, c: true },
    { label: "Restores cover if used up", a: false, b: true, c: false },
    { label: "Covers parents on the same plan", a: false, b: true, c: true },
  ];
  return (
    <div className="rounded-2xl bg-white shadow-[0_30px_60px_-30px_rgba(10,20,40,0.35)] ring-1 ring-ink/5 p-5 text-ink text-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">Family health cover</p>
        <Tag>Illustration</Tag>
      </div>
      <table className="mt-4 w-full">
        <thead>
          <tr className="text-xs text-slate2">
            <th className="text-left font-normal pb-3">Feature</th>
            <th className="font-normal pb-3 w-16">Plan A</th>
            <th className="font-medium pb-3 w-16 text-ink">
              <span className="inline-block rounded-full bg-gold/20 px-2 py-0.5">Plan B</span>
            </th>
            <th className="font-normal pb-3 w-16">Plan C</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-ink/5">
              <td className="py-2.5 pr-2">{r.label}</td>
              <td><Cell on={r.a} /></td>
              <td className="bg-gold/[0.07]"><Cell on={r.b} /></td>
              <td><Cell on={r.c} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 rounded-xl bg-paper px-3 py-2.5 text-xs text-slate2">
        <span className="font-medium text-ink">Our pick: Plan B.</span> Widest cover for a family with parents.
      </p>
    </div>
  );
}

export function ChatMock() {
  return (
    <div className="rounded-2xl bg-[#0b1a2e] ring-1 ring-white/10 p-5 text-sm text-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-gold/20 text-gold-light text-xs font-semibold flex items-center justify-center">KE</span>
          <div>
            <p className="font-semibold leading-none">Keerthi Enterprises</p>
            <p className="mt-1 text-xs text-emerald-300">online</p>
          </div>
        </div>
        <Tag dark>Illustration</Tag>
      </div>
      <div className="mt-4 space-y-3">
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-md bg-[#1f6b4f] p-3">
          <div className="flex items-center gap-2 rounded-lg bg-black/20 px-2.5 py-2">
            <FileText size={16} className="text-white/70" />
            <span className="text-xs">car-policy.pdf</span>
          </div>
          <p className="mt-2">My car policy renews next week. Can you check it?</p>
          <p className="mt-1 text-[10px] text-white/50 text-right flex items-center justify-end gap-1">10:42 <CheckCheck size={12} className="text-sky-300" /></p>
        </div>
        <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white/10 p-3">
          <p>Thanks! I've compared renewal options across insurers. The best one keeps your zero-depreciation cover. Shall I send the details?</p>
          <p className="mt-1 text-[10px] text-white/50 text-right">10:58</p>
        </div>
      </div>
    </div>
  );
}

export function ClaimMock() {
  const ref = useRef(null);
  const visible = useInView(ref, { threshold: 0.5 });
  const steps = [
    { label: "Claim registered", done: true },
    { label: "Documents submitted", done: true },
    { label: "Under review with insurer", active: true },
    { label: "Settled", done: false },
  ];
  return (
    <div ref={ref} className="rounded-2xl bg-white shadow-[0_30px_60px_-30px_rgba(10,20,40,0.35)] ring-1 ring-ink/5 p-5 text-sm text-ink">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">Health claim</p>
        <Tag>Illustration</Tag>
      </div>
      <div className="mt-4 h-1.5 rounded-full bg-ink/5 overflow-hidden">
        <div className="h-full rounded-full bg-gold transition-[width] duration-[1600ms] ease-out" style={{ width: visible ? "68%" : "0%" }} />
      </div>
      <ol className="mt-5 space-y-3.5">
        {steps.map((s) => (
          <li key={s.label} className="flex items-center gap-3">
            <span
              className={`relative w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                s.done ? "bg-emerald-500 text-white" : s.active ? "bg-gold/25" : "bg-ink/5"
              }`}
            >
              {s.done && <Check size={12} strokeWidth={3} />}
              {s.active && <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />}
            </span>
            <span className={s.done || s.active ? "text-ink" : "text-slate2"}>{s.label}</span>
            {s.active && <span className="ml-auto text-xs text-gold-deep">We're following up</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}
