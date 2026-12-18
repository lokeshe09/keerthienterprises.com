import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import logo from "../assets/logo-mark.webp";
import { navItems } from "./navItems";

export default function Header() {
  const { pathname } = useLocation();
  // The menu remembers which page it was opened on, so it closes by itself on navigation.
  const [openOnPath, setOpenOnPath] = useState(null);
  const menuOpen = openOnPath === pathname;
  const setMenuOpen = (open) => setOpenOnPath(open ? pathname : null);

  // Transparent over each page's photo; frosted navy once the page scrolls.
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setOpenOnPath(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  const linkClass = ({ isActive }) =>
    `relative py-2 text-[14px] font-medium transition-colors ${
      isActive
        ? "text-white after:absolute after:left-0 after:right-0 after:-bottom-[18px] after:h-[2px] after:bg-gold"
        : "text-white/65 hover:text-white"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${
        solid
          ? "bg-ink/80 backdrop-blur-xl backdrop-saturate-150 border-b border-white/10"
          : "bg-transparent border-b border-white/15"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-6">
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0" aria-label="Keerthi Enterprises home">
          <img src={logo} alt="" className="w-10 h-10 sm:w-11 sm:h-11 object-contain shrink-0" />
          <span className="flex flex-col leading-none min-w-0">
            <span className="font-display text-[15px] sm:text-[17px] md:text-[19px] uppercase tracking-[0.08em] sm:tracking-[0.14em] leading-[1.1]">
              Keerthi<br className="sm:hidden" /> Enterprises
            </span>
            <span className="hidden sm:block mt-1.5 text-[10.5px] text-white/60 tracking-[0.2em] uppercase">Insurance Broking Services</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === "/"} className={linkClass}>
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a href="tel:+916309832224" className="btn btn-gold hidden xl:inline-flex !py-2.5 !px-4 !text-[13.5px] tabular">
            <Phone size={15} /> +91 63098 32224
          </a>
          <a href="tel:+916309832224" className="btn btn-gold xl:hidden !p-0 w-10 h-10" aria-label="Call +91 63098 32224">
            <Phone size={17} />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="btn btn-line-light lg:hidden !p-0 w-10 h-10"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="lg:hidden border-t border-white/10" aria-label="Main">
          <ul className="max-w-[1320px] mx-auto px-5 py-2">
            {navItems.map((item) => (
              <li key={item.path} className="border-b border-white/10 last:border-0">
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-4 font-display text-xl ${isActive ? "text-gold-light" : "text-white"}`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
