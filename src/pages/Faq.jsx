import { useState } from "react";
import { Plus, Phone } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import stillDoctor from "../assets/still-doctor.webp";

export default function Faq() {
  useSEO({
    title: "FAQ | Frequently Asked Questions | Keerthi Enterprises",
    description: "Read frequently asked questions about Life, Health, Motor, and Non-Motor Insurance, customized quotes, claims guidance, and renewal processes with Keerthi Enterprises.",
    canonical: "/faq",
  });

  const [activeFaq, setActiveFaq] = useState(0);

  const faqs = [
    {
      q: "What types of insurance products do you offer?",
      a: "We offer tailored Life Insurance (Term & Whole Life), Health Insurance (Individual & Family Floater plans), Motor Insurance (Car, Bike, and Commercial vehicles), and Non-Motor Insurance (Property, Fire, Marine, Liability, and Shopkeeper cover) from top national insurers."
    },
    {
      q: "What does Non-Motor insurance cover?",
      a: "Non-Motor insurance protects commercial assets and businesses. It covers Fire & Allied Perils, Marine & Cargo transit, Public/Product Liability, Workmen's Compensation, Shopkeeper's Multi-peril packages, and Office/Factory properties."
    },
    {
      q: "How does your claim assistance work?",
      a: "Our claims service is completely End-to-End. Simply contact our support on Call or WhatsApp. We handle the paperwork, coordinate directly with insurers, and expedite your settlement."
    },
    {
      q: "Are cashless health options supported?",
      a: "Yes! Our partner policies offer cashless treatment features across 5,000+ top-rated network hospitals pan-India, giving you stress-free medical care."
    },
    {
      q: "Are there any consultancy fees for quotes?",
      a: "No, our comparison advisory, expert consulting, and claim support services are completely transparent and free for all our valued customers."
    },
    {
      q: "How can I renew my existing policies through you?",
      a: "Renewing is simple! Just send us a photo or PDF of your existing policy on WhatsApp. We will compare options across top insurers to guarantee you get the best deal for your renewal."
    },
    {
      q: "What documents are required to buy a new policy?",
      a: "For general health/life protection, we need standard identity/address proof (like Aadhar or PAN) and medical history. For motor policies, the vehicle's Registration Certificate (RC) and prior policy details are sufficient."
    },
    {
      q: "Can I customize policy coverage and add riders?",
      a: "Absolutely! We help you customize coverage with top riders including Critical Illness, Zero-Depreciation (for vehicles), Personal Accident cover, and hospital daily cash options based on your budget."
    },
    {
      q: "Where is Keerthi Enterprises based?",
      a: "Our headquarters is based in ECIL, Hyderabad, serving all of Telangana and India with reliable local presence and dedicated physical/online customer service."
    }
  ];

  return (
    <div className="flex flex-col">
      <PageHeader
        title="FAQ's"
        subtitle="Frequently Asked Questions & Support"
        image={stillDoctor}
        position="60% 35%"
      />

      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid gap-14 lg:grid-cols-12">
          {/* Side rail */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 border-t border-ink/15 pt-8">
              <p className="text-[13px] text-slate2">Official Support</p>
              <p className="mt-2 text-lg font-semibold">MON - SAT | 10:00 AM - 06:30 PM</p>
              <a href="tel:+916309832224" className="btn btn-ink mt-8 tabular">
                <Phone size={16} /> +91 63098 32224
              </a>
            </div>
          </aside>

          {/* Questions */}
          <div className="lg:col-span-8 border-t border-ink/15">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="border-b border-ink/15">
                  <h2>
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full flex items-start justify-between gap-8 py-7 text-left group"
                      id={`faq-btn-${idx}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                    >
                      <span className={`font-display text-2xl md:text-[30px] leading-snug transition-colors ${isOpen ? "text-ink" : "text-ink/80 group-hover:text-ink"}`}>
                        {faq.q}
                      </span>
                      <span className={`mt-1 w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                        isOpen ? "rotate-45 bg-ink border-ink text-white" : "border-ink/25 text-ink group-hover:border-ink"
                      }`}>
                        <Plus size={17} />
                      </span>
                    </button>
                  </h2>
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-btn-${idx}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-8 pr-16 text-base md:text-[17px] text-slate2 leading-relaxed max-w-2xl">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
