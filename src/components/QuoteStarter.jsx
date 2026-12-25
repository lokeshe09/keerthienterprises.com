import { useState } from "react";
import { HeartHandshake, Activity, Car, Building2, ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { waLink } from "../data/site";

// Three-step quote starter that lives on the hero:
// 1) what to protect, 2) one qualifying question, 3) name + phone → WhatsApp.
const NEEDS = [
  {
    id: "life",
    label: "My family",
    sub: "Life insurance",
    icon: HeartHandshake,
    question: "What kind of cover are you looking for?",
    options: ["Term insurance", "Whole life", "ULIP", "Retirement plan", "Not sure yet"],
  },
  {
    id: "health",
    label: "My health",
    sub: "Health insurance",
    icon: Activity,
    question: "Who should the plan cover?",
    options: ["Just me", "Me and my partner", "My family", "My parents"],
  },
  {
    id: "motor",
    label: "My vehicle",
    sub: "Motor insurance",
    icon: Car,
    question: "What do you drive?",
    options: ["Car", "Two-wheeler", "Commercial vehicle"],
  },
  {
    id: "business",
    label: "My business",
    sub: "Business insurance",
    icon: Building2,
    question: "What do you need to protect?",
    options: ["Shop", "Office", "Factory or warehouse", "Goods in transit"],
  },
];

export default function QuoteStarter({ className = "" }) {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState(null);
  const [detail, setDetail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const current = NEEDS.find((n) => n.id === need);
  const totalSteps = 3;

  const pickNeed = (id) => {
    setNeed(id);
    setDetail("");
    setStep(1);
  };
  const pickDetail = (value) => {
    setDetail(value);
    setStep(2);
  };
  const reset = () => {
    setStep(0);
    setNeed(null);
    setDetail("");
  };

  const submit = (e) => {
    e.preventDefault();
    const message = `Hello Keerthi Enterprises, I'd like a quote.

- *Insurance:* ${current.sub}
- *Details:* ${detail}
- *Name:* ${name.trim()}
- *Phone:* ${phone.trim()}`;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setStep(3);
  };

  return (
    <div className={`glass-dark rounded-[28px] p-6 sm:p-7 text-white ${className}`}>
      {/* Header: progress */}
      <div className="flex items-center justify-between gap-4">
        {step > 0 && step < 3 ? (
          <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition-colors">
            <ArrowLeft size={15} /> Back
          </button>
        ) : (
          <p className="text-sm text-white/70">{step === 3 ? "Request ready" : "Free quote in under a minute"}</p>
        )}
        {step < 3 && <p className="text-xs text-white/50 tabular">Step {step + 1} of {totalSteps}</p>}
      </div>
      <div className="mt-4 h-[3px] rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
        <div className="h-full bg-gold transition-[width] duration-500 ease-out" style={{ width: `${(Math.min(step + 1, 3) / totalSteps) * 100}%` }} />
      </div>

      <div className="mt-6 min-h-[264px]" aria-live="polite">
        {step === 0 && (
          <fieldset key="s0" className="page-enter">
            <legend className="text-2xl font-semibold tracking-[-0.03em]">What would you like to protect?</legend>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {NEEDS.map((n) => {
                const Icon = n.icon;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => pickNeed(n.id)}
                    className="group text-left rounded-2xl border border-white/15 bg-white/[0.04] p-4 hover:bg-white hover:text-ink hover:border-white transition-colors duration-300"
                  >
                    <Icon size={20} strokeWidth={1.6} className="text-gold-light group-hover:text-gold-deep transition-colors" />
                    <span className="block mt-4 font-semibold tracking-[-0.02em]">{n.label}</span>
                    <span className="block text-xs text-white/55 group-hover:text-slate2 transition-colors">{n.sub}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {step === 1 && current && (
          <fieldset key="s1" className="page-enter">
            <legend className="text-2xl font-semibold tracking-[-0.03em]">{current.question}</legend>
            <div className="mt-5 flex flex-wrap gap-2">
              {current.options.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => pickDetail(o)}
                  aria-pressed={detail === o}
                  className={`rounded-full border px-4 py-2.5 text-[15px] transition-colors duration-300 ${
                    detail === o ? "bg-white text-ink border-white" : "border-white/20 bg-white/[0.04] hover:border-white/60"
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
            <p className="mt-6 text-sm text-white/50">{current.sub}</p>
          </fieldset>
        )}

        {step === 2 && current && (
          <form key="s2" onSubmit={submit} className="page-enter">
            <p className="text-2xl font-semibold tracking-[-0.03em]">Where should we send your options?</p>
            <p className="mt-1 text-sm text-white/55">{current.sub}, {detail.toLowerCase()}</p>
            <div className="mt-5 space-y-2.5">
              <label htmlFor="qs-name" className="sr-only">Your name</label>
              <input
                id="qs-name"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-2xl bg-white/[0.07] border border-white/15 px-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:border-gold-light focus:bg-white/10 transition-colors"
              />
              <label htmlFor="qs-phone" className="sr-only">Phone number</label>
              <input
                id="qs-phone"
                type="tel"
                required
                inputMode="tel"
                autoComplete="tel"
                pattern="[0-9+ \-]{10,16}"
                title="Use 10 to 16 characters: digits, spaces, + or -"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone number"
                className="w-full rounded-2xl bg-white/[0.07] border border-white/15 px-4 py-3.5 text-white placeholder:text-white/40 tabular focus:outline-none focus:border-gold-light focus:bg-white/10 transition-colors"
              />
            </div>
            <button type="submit" className="btn btn-gold w-full mt-4">
              Get my quote on WhatsApp <ArrowRight size={17} className="arrow" />
            </button>
          </form>
        )}

        {step === 3 && current && (
          <div key="s3" className="page-enter">
            <span className="w-12 h-12 rounded-full bg-emerald-400/15 border border-emerald-400/40 flex items-center justify-center">
              <Check size={22} className="text-emerald-300" />
            </span>
            <p className="mt-5 text-2xl font-semibold tracking-[-0.03em]">WhatsApp is open with your request.</p>
            <p className="mt-2 text-white/65 leading-relaxed">Tap send, and an advisor will reply with {current.sub.toLowerCase()} options during office hours.</p>
            <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
              <RotateCcw size={14} /> Start another quote
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
