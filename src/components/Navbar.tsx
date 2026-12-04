import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Phone, FileText, Menu, X, ShieldCheck, MapPin } from 'lucide-react';
import type { ShopConfig } from '../config/shopConfig';

interface NavbarProps {
  config: ShopConfig;
  onOpenEstimate: (serviceId?: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Insurance & Claims', href: '#insurance' },
  { label: 'Before & After', href: '#before-after' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ config, onOpenEstimate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_18px_rgba(15,23,42,0.08)] border-b border-slate-200/80'
          : 'bg-white border-b border-slate-200/70'
      }`}
    >
      {/* Top Utility Micro-Bar (Desktop) */}
      <div className="hidden lg:block bg-slate-950 text-slate-300 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium">
              <MapPin className="w-3.5 h-3.5 text-accent-on-dark" />
              {config.contact.addressLine1}, {config.contact.city}, {config.contact.state}{' '}
              {config.contact.zip}
            </span>
            <span className="text-slate-600">|</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-accent-on-dark" />
              All Major Insurance Accepted • Lifetime Workmanship Warranty
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono-tech text-[11px] text-slate-400">
            <span>Mon–Fri 7:30 AM – 5:30 PM</span>
            <span className="text-emerald-400 inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Same-Day Estimates
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
        {/* Brand Emblem & Name */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none ring-accent rounded-lg py-1"
          aria-label={config.brand.shopName}
        >
          <div className="relative w-10 h-10 rounded-lg bg-slate-950 flex items-center justify-center shrink-0 overflow-hidden shadow-sm border border-slate-800">
            <div
              className="absolute inset-x-0 bottom-0 h-1 bg-accent-static"
              aria-hidden="true"
            />
            <span className="font-display font-bold text-white text-sm tracking-tight">
              {config.brand.shortMark}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-slate-950 text-base sm:text-lg leading-tight tracking-tight group-hover:text-slate-700 transition-colors">
              {config.brand.shopName}
            </span>
            <span className="text-[11px] font-medium text-slate-500 tracking-wide uppercase">
              {config.contact.city}, {config.contact.state} • Est. {config.brand.foundedYear}
            </span>
          </div>
        </a>

        {/* Desktop Anchor Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 text-sm font-medium text-slate-700 hover:text-slate-950 rounded-md hover:bg-slate-100/80 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Conversion Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={config.contact.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-sm font-semibold text-slate-800 hover:text-slate-950 border border-slate-200 hover:border-slate-300 bg-slate-50/70 hover:bg-slate-100 transition-all"
          >
            <Phone className="w-4 h-4 text-accent" />
            <span className="font-mono-tech text-[13px] tracking-tight">
              {config.contact.phoneDisplay}
            </span>
          </a>

          <button
            type="button"
            onClick={() => onOpenEstimate()}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-accent shadow-sm hover:shadow-md active:scale-[0.98] transition-all cursor-pointer ring-accent"
          >
            <FileText className="w-4 h-4" />
            <span>Get Free Estimate</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 border border-slate-200"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        className="h-[2.5px] bg-accent-static origin-left"
        style={{ scaleX }}
        aria-hidden="true"
      />

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-3 border-t border-slate-100 flex flex-col gap-2.5">
              <a
                href={config.contact.phoneHref}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-slate-300 text-slate-900 font-semibold text-sm"
              >
                <Phone className="w-4 h-4 text-accent" />
                Call {config.contact.phoneDisplay}
              </a>
              <p className="text-xs text-center text-slate-500">
                {config.contact.addressLine1}, {config.contact.city}, {config.contact.state}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
