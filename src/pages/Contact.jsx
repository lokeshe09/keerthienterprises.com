import { useState } from "react";
import { Send, Phone, Mail, ChevronDown, Clock, ArrowUpRight } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import stillRoad from "../assets/still-road.webp";

export default function Contact() {
  useSEO({
    title: "Contact Us | Get Insurance Quote | Keerthi Enterprises",
    description: "Connect with India's trusted insurance broker. Call +91 63098 32224 or submit your enquiry online for free quotes.",
    canonical: "/contact",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const phoneNumber = "916309832224";
    const insuranceType = formData.service === "OTHER"
      ? "GENERAL CONSULTATION"
      : formData.service
        ? `${formData.service} INSURANCE`
        : "GENERAL INSURANCE";
    const whatsappMessage = `Hi Keerthi Enterprises,

I would like to submit an insurance enquiry with the following details:

- *Name:* ${formData.name.trim()}
- *Phone:* ${formData.phone.trim()}
- *Insurance:* ${insuranceType}
- *Message:* ${formData.message.trim() || "No specific message provided"}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const labelClass = "block text-[13px] font-medium text-slate2 mb-2";

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Hire Us"
        subtitle="Get a Free Professional Quote Today"
        image={stillRoad}
        position="30% 65%"
      />

      <section className="bg-paper">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid gap-16 lg:grid-cols-12">
          {/* DIRECT CONTACT */}
          <div className="lg:col-span-5">
            <dl className="border-t border-ink/15">
              <div className="py-8 border-b border-ink/15">
                <dt className="flex items-center gap-2 text-[13px] text-slate2"><Phone size={15} className="text-gold-deep" /> Phone Helpline</dt>
                <dd className="mt-3">
                  <a href="tel:+916309832224" className="group inline-flex items-center gap-2 text-[28px] min-[400px]:text-3xl md:text-4xl font-semibold tracking-tight tabular whitespace-nowrap hover:text-gold-deep transition-colors">
                    +91 63098 32224
                    <ArrowUpRight size={22} className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </dd>
              </div>
              <div className="py-8 border-b border-ink/15">
                <dt className="flex items-center gap-2 text-[13px] text-slate2"><Mail size={15} className="text-gold-deep" /> Direct Email</dt>
                <dd className="mt-3">
                  <a href="mailto:keerthienterpriseshyd1972@gmail.com" className="text-base md:text-lg font-semibold break-all tracking-wide hover:text-gold-deep transition-colors">
                    KEERTHIENTERPRISESHYD1972@GMAIL.COM
                  </a>
                </dd>
              </div>
              <div className="py-8 border-b border-ink/15">
                <dt className="flex items-center gap-2 text-[13px] text-slate2"><Clock size={15} className="text-gold-deep" /> Official Support</dt>
                <dd className="mt-3 text-lg font-semibold">MON - SAT | 10:00 AM - 06:30 PM</dd>
              </div>
            </dl>
          </div>

          {/* ENQUIRY FORM */}
          <section className="lg:col-span-7 bg-white border border-line rounded-md p-6 sm:p-10 md:p-12" aria-labelledby="enquiry-heading">
            <h2 id="enquiry-heading" className="font-display text-4xl md:text-5xl">Enquiry Form</h2>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="field"
                    placeholder="EX: JOHN SMITH"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className={labelClass}>Phone Number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="[0-9+ \-]{10,16}"
                    title="Use 10 to 16 characters: digits, spaces, + or -"
                    value={formData.phone}
                    onChange={handleChange}
                    className="field tabular"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-service" className={labelClass}>Insurance Type</label>
                <div className="relative">
                  <select
                    id="contact-service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="field appearance-none pr-11"
                  >
                    <option value="">SELECT SERVICE</option>
                    <option value="LIFE">LIFE INSURANCE</option>
                    <option value="HEALTH">HEALTH INSURANCE</option>
                    <option value="MOTOR">MOTOR INSURANCE</option>
                    <option value="NON-MOTOR">NON-MOTOR INSURANCE</option>
                    <option value="OTHER">GENERAL CONSULTATION</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="field resize-y min-h-[140px]"
                  placeholder="YOUR REQUIREMENTS..."
                />
              </div>

              <button type="submit" className="btn btn-ink w-full sm:w-auto !px-10">
                Send Request <Send size={16} />
              </button>
            </form>
          </section>
        </div>
      </section>
    </div>
  );
}
