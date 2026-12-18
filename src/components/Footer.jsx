import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import logo from "../assets/logo-mark.webp";
import { navItems } from "./navItems";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8">
        {/* Brand row */}
        <div className="py-14 md:py-20 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end border-b border-white/10">
          <Link to="/" className="flex items-center gap-5">
            <img src={logo} alt="" className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-2xl sm:text-3xl md:text-5xl uppercase tracking-[0.08em] sm:tracking-[0.1em]">Keerthi Enterprises</span>
              <span className="mt-3 text-xs text-white/55 tracking-[0.24em] uppercase">Insurance Broking Services</span>
            </span>
          </Link>
          <a href="tel:+916309832224" className="group flex items-center gap-3 text-[26px] sm:text-3xl md:text-4xl font-semibold tracking-tight text-gold-light tabular whitespace-nowrap hover:text-white transition-colors">
            +91 63098 32224
            <ArrowUpRight size={26} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        {/* Columns */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr_1fr] divide-white/10 lg:divide-x">
          <div className="py-10 lg:pr-10">
            <p className="text-[15px] text-white/70 leading-relaxed max-w-xs">
              India's 100% Trusted Partner with Decades of Experience
            </p>
          </div>

          <div className="py-10 lg:px-10">
            <h2 className="text-[11px] text-white/45 tracking-[0.2em] uppercase mb-5">Quick Links</h2>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-y-2.5 gap-x-4">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-[15px] text-white/80 hover:text-gold-light transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="py-10 lg:px-10">
            <h2 className="text-[11px] text-white/45 tracking-[0.2em] uppercase mb-5">Contact</h2>
            <ul className="space-y-4 text-[15px] text-white/80">
              <li>
                <a href="tel:+916309832224" className="flex gap-3 hover:text-gold-light transition-colors tabular">
                  <Phone size={16} className="text-gold shrink-0 mt-1" /> +91 63098 32224
                </a>
              </li>
              <li>
                <a href="mailto:keerthienterpriseshyd1972@gmail.com" className="flex gap-3 hover:text-gold-light transition-colors break-all">
                  <Mail size={16} className="text-gold shrink-0 mt-1" /> keerthienterpriseshyd1972@gmail.com
                </a>
              </li>
              <li className="flex gap-3 leading-relaxed">
                <MapPin size={16} className="text-gold shrink-0 mt-1" />
                H No: 42-553/2, Flat No: 104A, 3rd Floor, Green Hills Colony, Opp: Kapra Municipal Office, Moula-ali, Hyderabad – 500062, Telangana State
              </li>
            </ul>
          </div>

          <div className="py-10 lg:pl-10">
            <h2 className="text-[11px] text-white/45 tracking-[0.2em] uppercase mb-5">Official Support</h2>
            <p className="flex gap-3 text-[15px] text-white/80">
              <Clock size={16} className="text-gold shrink-0 mt-1" /> Mon - Sat: 10:00 AM - 6:30 PM
            </p>
          </div>
        </div>

        {/* Legal row */}
        <div className="py-6 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-white/45 tabular">
          <p>© 2017-2026 Keerthi Enterprises. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-1">
            <span>GSTIN Registered <span className="text-white/75">36AMZPL3954H1ZC</span></span>
            <span>MSME Certified <span className="text-white/75">UDYAM-TS-02-0029886</span></span>
          </p>
        </div>
      </div>
    </footer>
  );
}
