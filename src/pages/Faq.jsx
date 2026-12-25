import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Phone, X } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { PHONE, TEL, HOURS } from "../data/site";

const faqs = [
  {
    q: "What types of insurance do you offer?",
    a: "Life insurance (term and whole life), health insurance (individual and family floater), motor insurance (car, two-wheeler and commercial vehicles) and business, or non-motor, insurance (property, fire, marine, liability and shopkeeper's packages), all from leading national insurers.",
  },
  {
    q: "What does business (non-motor) insurance cover?",
    a: "It protects commercial assets and businesses: fire and allied perils, marine and cargo in transit, public and product liability, workmen's compensation, shopkeeper's multi-peril packages, and office or factory property.",
  },
  {
    q: "How does your claim support work?",
    a: "It's end to end. Contact us by phone or WhatsApp and we take it from there: we prepare the paperwork, coordinate directly with your insurer and follow up until the claim is settled.",
  },
  {
    q: "Do your health plans offer cashless treatment?",
    a: "Yes. Our partner health policies offer cashless treatment at 5,000+ network hospitals across India.",
  },
  {
    q: "Do you charge for quotes or advice?",
    a: "No. Our comparisons, consultations and claim support are free for every client.",
  },
  {
    q: "How do I renew an existing policy through you?",
    a: "Send us a photo or PDF of your current policy on WhatsApp. We'll compare renewal options across insurers and recommend the best fit.",
  },
  {
    q: "What documents do I need for a new policy?",
    a: "For life and health cover: identity and address proof (such as Aadhaar or PAN) and your medical history. For motor cover: the vehicle's Registration Certificate (RC) and your previous policy details.",
  },
  {
    q: "Can I customise my cover with riders?",
    a: "Yes. We can add riders such as critical illness, zero depreciation for vehicles, personal accident cover and hospital daily cash, to suit your needs and budget.",
  },
  {
    q: "Where are you based?",
    a: "Our head office is in ECIL, Hyderabad, with a branch in Gajularamaram. We serve clients across Telangana and the rest of India, in person, by phone and online.",
  },
];

export default function Faq() {
  useSEO({
    title: "FAQ | Insurance Questions Answered | Keerthi Enterprises",
    description: "Answers about life, health, motor and business insurance, claims, renewals, documents and fees from Keerthi Enterprises, Hyderabad.",
    canonical: "/faq",
  });

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqs.map((f, i) => ({ ...f, i }));
    return faqs.map((f, i) => ({ ...f, i })).filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="FAQ"
        title="Questions, answered."
        intro="Cover, claims, renewals and documents, explained plainly. Can't find yours? Ask us directly."
      />

      <section className="bg-white">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid gap-14 lg:grid-cols-12">
          {/* Side rail */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-8">
              <div className="relative">
                <label htmlFor="faq-search" className="sr-only">Search questions</label>
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate2 pointer-events-none" />
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions"
                  className="field !rounded-full pl-11 pr-11"
                  autoComplete="off"
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center hover:bg-paper" aria-label="Clear search">
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="rounded-[24px] bg-paper p-7">
                <p className="text-lg font-semibold tracking-[-0.02em]">Still have a question?</p>
                <p className="mt-2 text-slate2">{HOURS}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={TEL} className="btn btn-ink !py-3 tabular"><Phone size={16} /> {PHONE}</a>
                  <Link to="/contact" className="btn btn-line-dark !py-3">Contact us</Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Questions */}
          <div className="lg:col-span-8">
            <p className="text-sm text-slate2 mb-6" aria-live="polite">
              {query ? `${results.length} ${results.length === 1 ? "result" : "results"} for "${query.trim()}"` : `${faqs.length} questions`}
            </p>

            {results.length === 0 ? (
              <div className="rounded-[24px] border border-line p-10">
                <p className="text-xl font-semibold tracking-[-0.02em]">No questions match "{query.trim()}".</p>
                <p className="mt-2 text-slate2">
                  Try a different word, such as "claim" or "renewal", or call us on{" "}
                  <a href={TEL} className="text-ink underline underline-offset-4 tabular">{PHONE}</a>.
                </p>
              </div>
            ) : (
              <div className="border-t border-ink/10">
                {results.map((faq) => {
                  const isOpen = open === faq.i || Boolean(query);
                  return (
                    <Reveal key={faq.i} className="border-b border-ink/10">
                      <h2>
                        <button
                          type="button"
                          onClick={() => setOpen(open === faq.i ? null : faq.i)}
                          className="w-full flex items-start justify-between gap-8 py-7 text-left group"
                          id={`faq-btn-${faq.i}`}
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${faq.i}`}
                        >
                          <span className="text-xl md:text-2xl font-semibold tracking-[-0.03em] leading-snug">{faq.q}</span>
                          <span className={`mt-0.5 w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-all duration-500 ${
                            isOpen ? "rotate-45 bg-ink border-ink text-white" : "border-ink/20 group-hover:border-ink"
                          }`}>
                            <Plus size={17} />
                          </span>
                        </button>
                      </h2>
                      <div
                        id={`faq-panel-${faq.i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${faq.i}`}
                        className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-8 pr-14 text-[17px] text-slate2 leading-relaxed max-w-2xl">{faq.a}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
