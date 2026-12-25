import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Phone, ArrowRight, ChevronDown } from "lucide-react";
import logo from "../assets/logo-mark.webp";
import { navItems } from "./navItems";
import OpenBadge from "./OpenBadge";
import { PHONE, TEL, SERVICES } from "../data/site";
import { pauseScroll, resumeScroll } from "../lib/smoothScroll";

export default function Header() {
  const { pathname } = useLocation();

  // Menus remember the page they were opened on, so they close by themselves on navigation.
  const [menuOn, setMenuOn] = useState(null);
  const [megaOn, setMegaOn] = useState(null);
  const menuOpen = menuOn === pathname;
  const megaOpen = megaOn === pathname;
  const closeTimer = useRef(0);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOn(pathname);
  };
  const closeMegaSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOn(null), 160);
  };
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Transparent over each page's opening footage; frosted navy once the page scrolls.
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes whichever menu is open.
  useEffect(() => {
    if (!menuOpen && !megaOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOn(null);
        setMegaOn(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, megaOpen]);

  // Full-screen mobile menu: freeze the page behind it.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    pauseScroll();
    return () => {
      document.body.style.overflow = previous;
      resumeScroll();
    };
  }, [menuOpen]);

  const solid = (scrolled || megaOpen) && !menuOpen;
  const links = navItems.filter((item) => item.path !== "/contact" && item.path !== "/services");
  const onServices = pathname.startsWith("/services");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,border-color] duration-500 ${
          solid ? "bg-ink/80 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/10" : "bg-transparent border-b border-transparent"
        }`}
        onMouseLeave={closeMegaSoon}
      >
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between gap-6">
          <Link to="/" className="relative z-10 flex items-center gap-3 min-w-0" aria-label="Keerthi Enterprises home">
            <img src={logo} alt="" className="w-10 h-10 object-contain shrink-0" />
            <span className="text-[17px] font-semibold tracking-[-0.02em] whitespace-nowrap">Keerthi Enterprises</span>
          </Link>

          <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-1" aria-label="Main">
            <button
              type="button"
              onMouseEnter={openMega}
              onClick={() => (megaOpen ? setMegaOn(null) : openMega())}
              aria-expanded={megaOpen}
              aria-controls="mega-menu"
              className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-[14px] font-medium transition-colors ${
                onServices || megaOpen ? "text-white bg-white/10" : "text-white/70 hover:text-white"
              }`}
            >
              Services <ChevronDown size={14} className={`transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`} />
            </button>
            {links.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onMouseEnter={closeMegaSoon}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-[14px] font-medium transition-colors ${
                    isActive ? "text-white bg-white/10" : "text-white/70 hover:text-white"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className="relative z-10 flex items-center gap-2 shrink-0">
            <a href={TEL} className="hidden xl:inline-flex items-center gap-2 px-3 text-[14px] font-medium text-white/80 hover:text-white transition-colors tabular">
              <Phone size={15} /> {PHONE}
            </a>
            <Link to="/contact" className="btn btn-white hidden sm:inline-flex !py-2.5 !px-5 !text-[14px]">
              Get a quote
            </Link>
            <button
              type="button"
              onClick={() => setMenuOn(menuOpen ? null : pathname)}
              className="lg:hidden relative w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className={`absolute h-[1.5px] w-5 bg-white transition-transform duration-300 ${menuOpen ? "rotate-45" : "-translate-y-[4px]"}`} />
              <span className={`absolute h-[1.5px] w-5 bg-white transition-transform duration-300 ${menuOpen ? "-rotate-45" : "translate-y-[4px]"}`} />
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        <div
          id="mega-menu"
          onMouseEnter={openMega}
          className={`hidden lg:block absolute inset-x-0 top-full bg-ink/90 backdrop-blur-2xl border-b border-white/10 transition-[opacity,transform] duration-300 ${
            megaOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
          aria-hidden={!megaOpen}
        >
          <div className="max-w-[1320px] mx-auto px-8 py-8 grid grid-cols-12 gap-6">
            <div className="col-span-3 pr-6 border-r border-white/10">
              <p className="text-2xl font-semibold tracking-[-0.03em]">Insurance for every part of your life.</p>
              <Link to="/services" onClick={() => setMegaOn(null)} tabIndex={megaOpen ? 0 : -1} className="link-arrow mt-6 text-sm text-gold-light">
                All services <ArrowRight size={15} />
              </Link>
            </div>
            <ul className="col-span-9 grid grid-cols-4 gap-4">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`} onClick={() => setMegaOn(null)} tabIndex={megaOpen ? 0 : -1} className="group block">
                    <div className="media-zoom aspect-[4/3] rounded-xl overflow-hidden bg-navy">
                      <img src={s.poster} alt="" loading="lazy" className="w-full h-full object-cover" />
                    </div>
                    <p className="mt-3 font-semibold tracking-[-0.02em] flex items-center justify-between">
                      {s.name}
                      <ArrowRight size={15} className="text-white/40 group-hover:text-gold-light group-hover:translate-x-0.5 transition-all" />
                    </p>
                    <p className="mt-1 text-sm text-white/55 leading-snug line-clamp-2">{s.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden fixed inset-0 z-40 bg-ink text-white flex flex-col pt-[72px] page-enter" data-lenis-prevent>
          <nav aria-label="Main" className="flex-grow overflow-y-auto px-6 pt-8">
            <ul>
              {[{ name: "Home", path: "/" }, ...navItems].map((item, i) => (
                <li key={item.path} className="rise" style={{ "--d": `${0.04 * i}s` }}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3 text-[40px] font-semibold tracking-[-0.04em] ${isActive ? "text-gold-light" : "text-white"}`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="px-6 pb-10 pt-6 border-t border-white/10 space-y-4">
            <OpenBadge />
            <a href={TEL} className="flex items-center gap-3 text-lg font-medium tabular">
              <Phone size={18} className="text-gold" /> {PHONE}
            </a>
            <Link to="/contact" className="btn btn-gold w-full">
              Get a quote <ArrowRight size={17} className="arrow" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
