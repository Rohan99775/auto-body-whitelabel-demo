import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Shield,
  Star,
  Award,
  Clock,
  FileCheck2,
} from 'lucide-react';
import type { ShopConfig } from '../config/shopConfig';

interface HeroSectionProps {
  config: ShopConfig;
  onOpenEstimate: (serviceId?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ config, onOpenEstimate }) => {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FA] blueprint-grid border-b border-slate-200/80">
      {/* Subtle top-right radial architectural light */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full opacity-[0.07] blur-3xl bg-accent-static"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 lg:pt-20 lg:pb-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Conversion Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-accent-static" />
              <span>{config.hero.eyebrow}</span>
            </div>

            {/* High-Contrast Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-slate-950 leading-[1.07] tracking-tight">
              {config.hero.headlineStart}{' '}
              <span className="text-accent">{config.hero.headlineAccent}</span>
            </h1>

            {/* Concise, Authentic Subcopy */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {config.hero.subcopy}
            </p>

            {/* Primary & Secondary CTA Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenEstimate()}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base font-semibold text-white bg-accent shadow-md hover:shadow-lg active:scale-[0.99] transition-all cursor-pointer ring-accent"
              >
                <Camera className="w-4.5 h-4.5" />
                <span>{config.hero.primaryCta}</span>
                <ArrowRight className="w-4.5 h-4.5" />
              </button>

              <a
                href="#insurance"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-base font-semibold text-slate-900 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 transition-all shadow-xs"
              >
                <FileCheck2 className="w-4.5 h-4.5 text-slate-600" />
                <span>{config.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Trust Indicators Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200/90">
              {config.hero.trustHighlights.map((item, idx) => {
                const Icon = idx === 0 ? Shield : idx === 1 ? Clock : CheckCircle2;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-2.5 bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-200/80"
                  >
                    <div className="w-8 h-8 rounded-lg bg-accent-soft border border-accent-soft flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-950 leading-snug">{item.label}</p>
                      <p className="text-xs text-slate-500 leading-snug mt-0.5">{item.sublabel}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Architectural Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl bg-slate-950 p-2.5 sm:p-3 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)] border border-slate-800">
              {/* Top Spec Header inside Frame */}
              <div className="flex items-center justify-between px-3 py-2 mb-2 rounded-lg bg-slate-900/90 border border-slate-800/90">
                <div className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="truncate">{config.hero.bayStatusLabel}</span>
                </div>
                <span className="font-mono-tech text-[11px] text-slate-400 hidden sm:inline">
                  {config.contact.city.toUpperCase()}, {config.contact.state}
                </span>
              </div>

              {/* Main Shop Photograph */}
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-900">
                <img
                  src={config.hero.showcaseImage}
                  alt={`${config.brand.shopName} collision repair facility`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />

                {/* Floating Verified Rating Pill */}
                <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md rounded-xl px-3.5 py-2 shadow-lg border border-slate-200/80 flex items-center gap-2.5">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <div className="text-xs leading-tight">
                    <span className="font-bold text-slate-950">{config.brand.ratingScore}/5</span>
                    <span className="text-slate-500 ml-1">({config.brand.reviewCount} Reviews)</span>
                  </div>
                </div>

                {/* Bottom Overlay Quick Photo Estimate Bar */}
                <div className="absolute bottom-3.5 inset-x-3.5 bg-slate-950/88 backdrop-blur-md border border-white/12 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono-tech uppercase tracking-wider text-accent-on-dark font-semibold">
                      Photo Estimate Desk
                    </p>
                    <p className="text-sm font-medium text-white">
                      Snap 2–4 damage photos for a fast preliminary repair quote.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenEstimate()}
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-accent hover:opacity-95 transition cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    Upload Photos
                  </button>
                </div>
              </div>

              {/* Bottom Proof Telemetry Strip */}
              <div className="grid grid-cols-3 gap-2 mt-2.5">
                <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 px-3 py-2.5">
                  <p className="font-display font-bold text-white text-base sm:text-lg leading-none">
                    {config.brand.vehiclesRestored}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">Vehicles Restored</p>
                </div>
                <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 px-3 py-2.5">
                  <p className="font-display font-bold text-white text-base sm:text-lg leading-none">
                    15 Min
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">Drive-In Estimate</p>
                </div>
                <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 px-3 py-2.5">
                  <p className="font-display font-bold text-white text-base sm:text-lg leading-none">
                    Lifetime
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">Paint & Metal Warranty</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Architectural Certifications Bar */}
      <div className="carbon-strip border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono-tech text-[11px] uppercase tracking-widest text-slate-400">
            Shop Credentials & Repair Standards
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {config.brand.certifications.map((cert) => (
              <div
                key={cert}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200"
              >
                <Award className="w-4 h-4 text-accent-on-dark shrink-0" />
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
