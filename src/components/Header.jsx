import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import logo from "../assets/logo-mark.webp";
import { navItems } from "./navItems";
import { PHONE, TEL, HOURS } from "../data/site";

export default function Header() {
  const { pathname } = useLocation();
  // The menu remembers which page it was opened on, so it closes by itself on navigation.
  const [openOnPath, setOpenOnPath] = useState(null);
  const menuOpen = openOnPath === pathname;
  const setMenuOpen = (open) => setOpenOnPath(open ? pathname : null);

  // Transparent over each page's opening footage; frosted navy once the page scrolls.
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the full-screen menu is open: lock page scroll, close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpenOnPath(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const solid = scrolled && !menuOpen;
  const desktopLinks = navItems.filter((item) => item.path !== "/contact");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,border-color] duration-500 ${
          solid ? "bg-ink/75 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/10" : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between gap-6">
          <Link to="/" className="relative z-10 flex items-center gap-3 min-w-0" aria-label="Keerthi Enterprises home">
            <img src={logo} alt="" className="w-10 h-10 object-contain shrink-0" />
            <span className="text-[17px] font-semibold tracking-[-0.02em] whitespace-nowrap">Keerthi Enterprises</span>
          </Link>

          <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-1" aria-label="Main">
            {desktopLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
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
              onClick={() => setMenuOpen(!menuOpen)}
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
      </header>

      {/* Full-screen mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden fixed inset-0 z-40 bg-ink text-white flex flex-col pt-[72px] page-enter">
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
            <a href={TEL} className="flex items-center gap-3 text-lg font-medium tabular">
              <Phone size={18} className="text-gold" /> {PHONE}
            </a>
            <p className="text-sm text-white/50">{HOURS}</p>
            <Link to="/contact" className="btn btn-gold w-full">
              Get a quote <ArrowRight size={17} className="arrow" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
