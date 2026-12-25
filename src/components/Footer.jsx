import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import logo from "../assets/logo-mark.webp";
import OpenBadge from "./OpenBadge";
import { PHONE, TEL, EMAIL, HOURS, GSTIN, MSME, OFFICES, SERVICES, TAGLINE } from "../data/site";

const company = [
  { name: "About", path: "/about" },
  { name: "Locations", path: "/locations" },
  { name: "Client reviews", path: "/testimonials" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8">
        {/* Closing line */}
        <div className="pt-20 md:pt-28 pb-14 md:pb-20 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end border-b border-white/10">
          <p className="display text-[clamp(2.5rem,6vw,5.5rem)] max-w-3xl">{TAGLINE}</p>
          <a href={TEL} className="group inline-flex items-center gap-3 text-2xl md:text-3xl font-medium tracking-[-0.02em] text-gold-light tabular whitespace-nowrap hover:text-white transition-colors">
            {PHONE}
            <ArrowUpRight size={26} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        {/* Columns */}
        <div className="py-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="" className="w-12 h-12 object-contain" />
              <span className="text-lg font-semibold tracking-[-0.02em]">Keerthi Enterprises</span>
            </Link>
            <p className="mt-5 text-[15px] text-white/60 leading-relaxed max-w-xs">
              Insurance broking for families and businesses, from Hyderabad to the rest of India.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-medium text-white/45">Insurance</h2>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`} className="text-[15px] text-white/80 hover:text-white transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-medium text-white/45">Company</h2>
            <ul className="mt-5 space-y-3">
              {company.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-[15px] text-white/80 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-medium text-white/45">Get in touch</h2>
            <ul className="mt-5 space-y-3 text-[15px] text-white/80">
              <li><a href={TEL} className="hover:text-white transition-colors tabular">{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="hover:text-white transition-colors break-all">{EMAIL}</a></li>
              <li className="text-white/60">{HOURS}</li>
              <li><OpenBadge /></li>
              <li className="pt-2 text-white/60 leading-relaxed">{OFFICES[0].address}</li>
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="py-7 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-[13px] text-white/45">
          <p>© 2017–2026 Keerthi Enterprises. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-1">
            <span>GSTIN <span className="text-white/70 tabular">{GSTIN}</span></span>
            <span>MSME <span className="text-white/70 tabular">{MSME}</span></span>
          </p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="select-none pointer-events-none" aria-hidden="true">
        <p className="display text-center whitespace-nowrap text-[17vw] leading-[0.8] text-white/[0.04] -mb-[2vw]">Keerthi</p>
      </div>
    </footer>
  );
}
