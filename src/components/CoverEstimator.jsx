import { useState } from "react";
import { ArrowRight, Info } from "lucide-react";
import Reveal from "./Reveal";
import { waLink } from "../data/site";

// Free tool: a rule-of-thumb life cover estimate.
// Common guideline: 10–15× annual income, plus loans, minus savings and existing cover.
const inr = (n) => {
  const v = Math.max(0, n);
  if (v >= 1e7) return `₹${(v / 1e7).toLocaleString("en-IN", { maximumFractionDigits: 2 })} crore`;
  return `₹${(v / 1e5).toLocaleString("en-IN", { maximumFractionDigits: 1 })} lakh`;
};

function Slider({ id, label, value, setValue, min, max, step }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-medium">{label}</label>
        <output htmlFor={id} className="text-[15px] font-semibold tabular">{inr(value)}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="range mt-3 w-full"
        style={{ "--fill": `${((value - min) / (max - min)) * 100}%` }}
      />
    </div>
  );
}

export default function CoverEstimator() {
  const [income, setIncome] = useState(1200000);
  const [loans, setLoans] = useState(2000000);
  const [savings, setSavings] = useState(500000);

  const low = income * 10 + loans - savings;
  const high = income * 15 + loans - savings;

  const ask = waLink(
    `Hello Keerthi Enterprises, I used your life cover estimator. Annual income ${inr(income)}, loans ${inr(loans)}, savings/existing cover ${inr(savings)}. Estimate: ${inr(low)} to ${inr(high)}. I'd like advice on term insurance.`
  );

  return (
    <section className="bg-white">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-36 grid gap-12 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <p className="text-sm font-medium text-gold-deep">Free tool</p>
          <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] mt-4">How much life cover do you need?</h2>
          <p className="mt-6 text-lg text-slate2 leading-relaxed max-w-md">
            Move the sliders for a quick estimate. Then talk to an advisor for a plan that fits your family and budget.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="rounded-[28px] bg-paper p-6 sm:p-10">
            <div className="space-y-8">
              <Slider id="est-income" label="Your annual income" value={income} setValue={setIncome} min={300000} max={5000000} step={50000} />
              <Slider id="est-loans" label="Outstanding loans" value={loans} setValue={setLoans} min={0} max={10000000} step={100000} />
              <Slider id="est-savings" label="Savings and existing cover" value={savings} setValue={setSavings} min={0} max={10000000} step={100000} />
            </div>

            <div className="mt-10 rounded-2xl bg-ink text-white p-6 sm:p-8">
              <p className="text-sm text-white/60">Suggested life cover</p>
              <p className="mt-2 text-[clamp(1.9rem,4.5vw,3rem)] font-semibold tracking-[-0.04em] tabular" aria-live="polite">
                {inr(low)} <span className="text-white/40">to</span> {inr(high)}
              </p>
              <a href={ask} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-6">
                Discuss this with an advisor <ArrowRight size={17} className="arrow" />
              </a>
            </div>

            <p className="mt-5 flex gap-2 text-[13px] text-slate2 leading-relaxed">
              <Info size={15} className="shrink-0 mt-0.5" />
              Based on a common rule of thumb: 10 to 15 times annual income, plus loans, minus savings and existing cover. An estimate, not financial advice.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
