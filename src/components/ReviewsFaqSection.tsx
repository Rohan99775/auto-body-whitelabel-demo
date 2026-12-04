import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, BadgeCheck, ChevronDown, HelpCircle, MessageSquareQuote } from 'lucide-react';
import type { ShopConfig } from '../config/shopConfig';

interface ReviewsFaqSectionProps {
  config: ShopConfig;
}

export const ReviewsFaqSection: React.FC<ReviewsFaqSectionProps> = ({ config }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="reviews" className="py-20 lg:py-26 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-22">
        {/* Part 1: Verified Customer Reviews */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-widest text-accent">
                <MessageSquareQuote className="w-3.5 h-3.5" />
                <span>Verified Driver Feedback</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 leading-tight">
                Trusted by {config.contact.city} Drivers &amp; Local Fleets.
              </h2>
              <p className="text-slate-600 text-base sm:text-lg">
                Honest timelines, zero surprise bills, and factory-invisible paintwork backed by hundreds of local five-star reviews.
              </p>
            </div>

            {/* Aggregate Rating Proof Pill */}
            <div className="inline-flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-slate-950 text-white border border-slate-800 shrink-0">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-2xl font-bold leading-none">
                    {config.brand.ratingScore}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Based on {config.brand.reviewCount} Google &amp; Carfax Reviews
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {config.reviews.map((review, idx) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between gap-5 hover:border-slate-300 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      {review.source}
                    </span>
                  </div>

                  <p className="text-slate-800 text-sm sm:text-base leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display font-bold text-sm text-slate-950">
                      {review.author}
                    </p>
                    <p className="text-xs text-slate-500">
                      {config.contact.city}, {config.contact.state} • {review.dateLabel}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono-tech text-[11px] font-semibold text-slate-700">
                      {review.vehicle}
                    </p>
                    <p className="text-[11px] text-accent-dark font-medium">{review.service}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Part 2: Practical FAQs */}
        <div id="faq" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-widest text-accent">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Straight Answers</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-slate-950 leading-tight">
              Common Repair &amp; Insurance Questions.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              No jargon or runaround. Here is what local vehicle owners ask us most before dropping off their keys.
            </p>
            <div className="pt-2">
              <a
                href={config.contact.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-950 hover:text-accent transition-colors"
              >
                Still have a question? Call {config.contact.phoneDisplay} →
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-slate-950">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-accent' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-slate-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
