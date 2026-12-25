import React, { useState, useEffect } from 'react';
import { Menu, X, Flame } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioConfig';

interface NavbarProps {
  onJoinClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Membership', href: '#membership' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onJoinClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Subtle Demo Disclaimer Strip */}
      <div className="bg-zinc-950/95 border-b border-zinc-800/80 px-4 py-1.5 text-center text-[11px] sm:text-xs text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
          <span>{STUDIO_CONFIG.demoNotice}</span>
        </span>
      </div>

      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-[#09090b]/90 backdrop-blur-md border-b border-zinc-800/80 shadow-lg shadow-black/40'
            : 'bg-gradient-to-b from-[#09090b]/90 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Brand Logo */}
            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:scale-105 transition-transform">
                <Flame className="w-5 h-5 text-white fill-white/20" />
              </div>
              <div className="leading-tight">
                <span className="block font-[var(--font-heading)] text-lg md:text-xl font-extrabold tracking-tight text-white">
                  ZEST <span className="text-orange-500">FITNESS</span>
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  HSR Sector 7 • Studio
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-zinc-300 hover:text-orange-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={onJoinClick}
                className="px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold tracking-wide shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all cursor-pointer"
              >
                Join Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2.5 mr-1 rounded-lg text-zinc-200 hover:text-white bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800/80 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="md:hidden bg-[#0e0e12]/98 backdrop-blur-lg border-b border-zinc-800 px-4 pt-2 pb-6 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="block px-3 py-2.5 rounded-lg text-base font-medium text-zinc-200 hover:text-orange-400 hover:bg-zinc-800/50 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onJoinClick();
                }}
                className="w-full py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold tracking-wide shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
              >
                Join Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
