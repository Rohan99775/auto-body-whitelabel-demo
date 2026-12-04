import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Scale,
  CheckCircle2,
  Car,
  Truck,
  ArrowRight,
  FileSpreadsheet,
} from 'lucide-react';
import type { ShopConfig } from '../config/shopConfig';

interface InsuranceClaimsSectionProps {
  config: ShopConfig;
  onOpenEstimate: (serviceId?: string) => void;
}

export const InsuranceClaimsSection: React.FC<InsuranceClaimsSectionProps> = ({
  config,
  onOpenEstimate,
}) => {
  return (
    <section
      id="insurance"
      className="relative py-20 lg:py-26 bg-slate-950 text-white blueprint-grid-dark overflow-hidden"
    >
      {/* Subtle architectural corner glow */}
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full opacity-[0.11] blur-3xl bg-accent-static"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-widest text-accent-on-dark">
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Insurance Claims & Driver Rights</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Hassle-Free Claims From First Photo to Final Keys.
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Dealing with an accident is stressful enough. Bring us your claim number and we coordinate directly with your insurance carrier—protecting your vehicle’s safety and resale value every step of the way.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenEstimate('collision')}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-accent shadow-md hover:shadow-lg transition cursor-pointer"
          >
            <span>Start an Insurance Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4-Step Claims Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {config.claimSteps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="relative rounded-2xl bg-slate-900/90 border border-slate-800 p-6 flex flex-col justify-between gap-4 hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tech text-sm font-bold text-accent-on-dark bg-slate-950 border border-slate-800 px-3 py-1 rounded-lg">
                    STEP {step.number}
                  </span>
                  <span className="text-[11px] font-mono-tech text-slate-400">
                    {step.duration}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300/90 leading-relaxed">{step.description}</p>
              </div>
              <div className="h-0.5 w-10 rounded-full bg-accent-static/70" aria-hidden="true" />
            </motion.div>
          ))}
        </div>

        {/* Customer Rights + Accepted Carriers Split Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Know Your Rights Card */}
          <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/70 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-accent-on-dark">
                <Scale className="w-3.5 h-3.5" />
                <span>Know Your Rights — Anti-Steering Protection</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {config.customerRights.title}
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {config.customerRights.summary}
              </p>

              <ul className="space-y-3 pt-2">
                {config.customerRights.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm text-slate-200">
                    <CheckCircle2 className="w-4.5 h-4.5 text-accent-on-dark shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Towing & Rental Coordination Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-800">
              <div className="flex items-start gap-2.5 bg-slate-950/70 rounded-xl p-3.5 border border-slate-800/90">
                <Truck className="w-4.5 h-4.5 text-accent-on-dark shrink-0 mt-0.5" />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-white block mb-0.5">24/7 Tow Coordination</strong>
                  {config.contact.towingNote}
                </p>
              </div>
              <div className="flex items-start gap-2.5 bg-slate-950/70 rounded-xl p-3.5 border border-slate-800/90">
                <Car className="w-4.5 h-4.5 text-accent-on-dark shrink-0 mt-0.5" />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-white block mb-0.5">Rental Car Pickup</strong>
                  {config.contact.rentalPartnerNote}
                </p>
              </div>
            </div>
          </div>

          {/* Accepted Insurance Carriers Matrix */}
          <div className="lg:col-span-5 rounded-2xl bg-slate-900/70 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-slate-400 mb-3">
                <ShieldCheck className="w-4 h-4 text-accent-on-dark" />
                <span>Direct Electronic Billing</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
                We Work With Every Major US Insurer
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                Whether it is an at-fault, not-at-fault, comprehensive hail, or commercial fleet claim, we communicate directly with your adjuster.
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                {config.insuranceCarriers.map((carrier) => (
                  <div
                    key={carrier}
                    className="rounded-xl bg-slate-950/80 border border-slate-800 px-3.5 py-3 flex items-center justify-between"
                  >
                    <span className="font-display font-semibold text-sm text-slate-100">
                      {carrier}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-white">Paying Out of Pocket?</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Ask about our transparent self-pay & bumper-save repair options.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenEstimate()}
                className="shrink-0 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white text-slate-950 hover:bg-slate-200 transition cursor-pointer"
              >
                Get Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
