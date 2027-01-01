import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Smartphone } from 'lucide-react';

const centerLinks = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/privacy-policy', label: 'Privacy' },
  { to: '/about', label: 'About' },
];

export default function Navbar({ onOpenDownload }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/10 backdrop-blur-md transition-colors duration-300 ${
        scrolled ? 'bg-[#141024]/95 shadow-lg shadow-black/20' : 'bg-[#141024]/85'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="flex w-full items-center justify-between px-6 py-4 sm:px-10 lg:px-16"
      >
        {/* Left: Logo & Brand */}
        <Link to="/" className="flex items-center gap-2.5 group focus:outline-none">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#191429] border border-white/10 group-hover:border-[#B9A0FF]/50 transition-colors">
            <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path
                d="M20 26C20 19.3726 25.3726 14 32 14C38.6274 14 44 19.3726 44 26V34C44 40.6274 38.6274 46 32 46H22L16 51V34V26Z"
                stroke="#B9A0FF"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="28" cy="29" r="3" fill="#E7A8C8" />
              <circle cx="36" cy="29" r="3" fill="#E7A8C8" />
            </svg>
          </div>
          <span className="text-lg font-semibold tracking-tight text-[#F7F4FF]">
            Saarthi <span className="text-[#B9A0FF]">AI</span>
          </span>
        </Link>

        {/* Center: Primary Links */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-[#191429]/80 p-1">
          {centerLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#B9A0FF]/15 text-[#F7F4FF] border border-[#B9A0FF]/35 shadow-sm'
                    : 'text-[#AAA3BA] border border-transparent hover:text-[#F7F4FF] hover:bg-white/5'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right: Support & Download App */}
        <div className="hidden md:flex items-center gap-3">
          <NavLink
            to="/support"
            className={({ isActive }) =>
              `rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-[#B9A0FF]/15 text-[#F7F4FF] border border-[#B9A0FF]/35 shadow-sm'
                  : 'text-[#AAA3BA] border border-transparent hover:text-[#F7F4FF] hover:bg-white/5'
              }`
            }
          >
            Support
          </NavLink>
          <a
            href="/saarthi.apk"
            download="saarthi.apk"
            className="inline-flex items-center gap-2 rounded-lg bg-[#B9A0FF] px-4 py-2 text-sm font-semibold text-[#100D1C] transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Smartphone className="h-4 w-4" />
            Download App
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden rounded-lg p-2 text-[#AAA3BA] hover:bg-[#191429] hover:text-[#F7F4FF] transition-colors"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden border-b border-white/10 bg-[#100D1C]"
          >
            <div className="flex flex-col gap-2 px-4 pb-6 pt-2">
              {[...centerLinks, { to: '/support', label: 'Support' }].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#191429] text-[#F7F4FF]'
                        : 'text-[#AAA3BA] hover:bg-[#191429]/60 hover:text-[#F7F4FF]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href="/saarthi.apk"
                download="saarthi.apk"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#B9A0FF] px-4 py-3 text-sm font-semibold text-[#100D1C]"
              >
                <Smartphone className="h-4 w-4" />
                Download App
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
