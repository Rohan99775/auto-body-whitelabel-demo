import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wrench,
  Paintbrush,
  Sparkles,
  ScanLine,
  Truck,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ArrowRight,
  Layers,
} from 'lucide-react';
import type { ShopConfig } from '../config/shopConfig';

interface ServicesSectionProps {
  config: ShopConfig;
  onOpenEstimate: (serviceId?: string) => void;
}

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  collision: Wrench,
  paint: Paintbrush,
  'dent-hail': Sparkles,
  'frame-adas': ScanLine,
  'mechanical-fleet': Truck,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ config, onOpenEstimate }) => {
  const [activeServiceId, setActiveServiceId] = useState<string>(config.services[0].id);

  const activeService =
    config.services.find((s) => s.id === activeServiceId) || config.services[0];
  const ActiveIcon = SERVICE_ICONS[activeService.id] || Wrench;

  return (
    <section id="services" className="py-20 lg:py-26 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-widest text-accent">
              <Layers className="w-3.5 h-3.5" />
              <span>Collision & Refinishing Capabilities</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 leading-tight">
              Every Repair Built to Factory Safety & Finish Standards.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Select a service below to review exact coverage, shop-floor process steps, and realistic turnaround expectations.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onOpenEstimate(activeService.id)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline cursor-pointer"
            >
              Not sure what you need? Upload a photo for a free assessment
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Filter / Service Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0"
          role="tablist"
          aria-label="Repair services"
        >
          {config.services.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Wrench;
            const isActive = service.id === activeService.id;
            return (
              <button
                key={service.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveServiceId(service.id)}
                className={`relative shrink-0 inline-flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? 'text-white bg-slate-950 border-slate-950 shadow-md'
                    : 'text-slate-700 bg-slate-50 border-slate-200 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isActive ? 'text-accent-on-dark' : 'text-slate-500'}`}
                />
                <span>{service.tabLabel}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeServiceBar"
                    className="absolute inset-x-3 -bottom-px h-[3px] rounded-full bg-accent-static"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Service Detail Architecture */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
          >
            {/* Left Detail Card */}
            <div className="lg:col-span-7 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-6 sm:p-8 flex flex-col justify-between gap-7">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-white">
                      <ActiveIcon className="w-5 h-5 text-accent-on-dark" />
                    </div>
                    <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-accent-soft text-accent-dark border border-accent-soft">
                      {activeService.badgeMetric}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                    <Clock className="w-3.5 h-3.5 text-accent" />
                    Est. Turnaround: {activeService.turnaround}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                    {activeService.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-slate-700 mt-1.5">
                    {activeService.subtitle}
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                    {activeService.summary}
                  </p>
                </div>

                {/* Coverage Checklist */}
                <div className="pt-2">
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-slate-500 font-semibold mb-3">
                    What This Service Covers
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeService.coverage.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 bg-white p-3.5 rounded-xl border border-slate-200/80 text-sm text-slate-800 leading-snug"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom CTA & Warranty Bar */}
              <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-900">
                      Shop Guarantee
                    </p>
                    <p className="text-xs text-slate-600">{activeService.warrantyNote}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenEstimate(activeService.id)}
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-accent shadow-sm hover:shadow-md transition cursor-pointer"
                >
                  <span>Estimate {activeService.tabLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Shop-Floor Blueprint Process Card */}
            <div className="lg:col-span-5 rounded-2xl bg-slate-950 text-white p-6 sm:p-8 border border-slate-800 blueprint-grid-dark flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-accent-on-dark font-semibold">
                    Shop-Floor Blueprint
                  </span>
                  <span className="font-mono-tech text-[11px] text-slate-400">
                    4-Stage Quality Workflow
                  </span>
                </div>

                <div className="space-y-5">
                  {activeService.processSteps.map((step, index) => (
                    <div key={step.step} className="relative flex items-start gap-4">
                      {index < activeService.processSteps.length - 1 && (
                        <div
                          className="absolute left-[15px] top-9 bottom-[-20px] w-px bg-slate-800"
                          aria-hidden="true"
                        />
                      )}
                      <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center font-mono-tech text-xs font-semibold text-accent-on-dark shrink-0">
                        0{index + 1}
                      </div>
                      <div className="pt-0.5">
                        <h5 className="font-display font-semibold text-white text-base">
                          {step.step.replace(/^\d+\s*/, '')}
                        </h5>
                        <p className="text-sm text-slate-300/90 leading-relaxed mt-1">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                  Ideal For
                </p>
                <p className="text-sm text-slate-100 font-medium mt-1 leading-relaxed">
                  {activeService.idealFor}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
