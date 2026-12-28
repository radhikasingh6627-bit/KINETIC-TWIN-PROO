
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Reviews', href: '#reviews' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06100D]/90 backdrop-blur-2xl border-b border-emerald-400/20 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'bg-[#06100D]/75 backdrop-blur-xl border-b border-white/5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">

          {/* Logo */}
          <a href="#home" aria-label="KinetiQ Pro home" className="shrink-0">
            <Logo variant="dark" />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative text-sm font-medium text-[#A7C4B5] transition-all duration-300 hover:text-[#6EE7B7] after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:rounded-full after:bg-[#10B981] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/app"
              className="group inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-gradient-to-r from-[#10B981] to-[#059669] px-5 py-2.5 text-sm font-semibold text-[#06100D] shadow-[0_0_20px_rgba(16,185,129,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(16,185,129,0.38)]"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-emerald-400/20 bg-[#0F211B]/70 p-2.5 text-[#6EE7B7] transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-400/10 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-emerald-400/15 bg-[#06100D]/95 backdrop-blur-2xl px-4 pb-6 pt-3 shadow-[0_20px_35px_rgba(0,0,0,0.3)]">
          <nav
            className="flex flex-col space-y-1"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-transparent px-3.5 py-3 text-sm font-medium text-[#A7C4B5] transition-all duration-300 hover:border-emerald-400/15 hover:bg-[#0F211B] hover:text-[#6EE7B7]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-emerald-400/15 pt-4">
            <Link
              to="/app"
              onClick={() => setMobileOpen(false)}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] px-5 py-3 text-sm font-semibold text-[#06100D] shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all duration-300 hover:shadow-[0_0_28px_rgba(16,185,129,0.4)]"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
