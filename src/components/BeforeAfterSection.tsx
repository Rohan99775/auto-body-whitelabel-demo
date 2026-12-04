import React, { useState, useRef, useCallback } from 'react';
import {
  MoveHorizontal,
  Clock,
  CheckCircle2,
  SlidersHorizontal,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import type { ShopConfig } from '../config/shopConfig';

interface BeforeAfterSectionProps {
  config: ShopConfig;
  onOpenEstimate: (serviceId?: string) => void;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({
  config,
  onOpenEstimate,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [sliderPercent, setSliderPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = config.beforeAfterCases[selectedIndex] || config.beforeAfterCases[0];

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setSliderPercent(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPercent((p) => Math.max(4, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPercent((p) => Math.min(96, p + 5));
    }
  };

  const mapCategoryToService = (category: string) => {
    if (category.includes('Paint')) return 'paint';
    if (category.includes('Hail')) return 'dent-hail';
    return 'collision';
  };

  return (
    <section
      id="before-after"
      className="py-20 lg:py-26 bg-[#F7F8FA] blueprint-grid border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header + Category Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-widest text-accent">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Interactive Repair Proof</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 leading-tight">
              Inspect the Craftsmanship. Slide Before &amp; After.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Drag the center handle left or right to inspect real panel fitment, clearcoat reflection, and paintless hail restoration.
            </p>
          </div>

          {/* Category Switcher */}
          <div
            className="inline-flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs"
            role="tablist"
            aria-label="Before and after repair categories"
          >
            {config.beforeAfterCases.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedIndex(idx);
                    setSliderPercent(50);
                  }}
                  className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-slate-950 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  {item.category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Interactive Draggable Comparison Viewport */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
              tabIndex={0}
              role="slider"
              aria-label={`Before and after comparison for ${activeCase.title}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(sliderPercent)}
              className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-300 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22)] select-none touch-none cursor-ew-resize ring-accent"
            >
              {/* Base Layer: AFTER (Delivered / Restored) */}
              <img
                src={activeCase.afterImage}
                alt={`After repair: ${activeCase.title}`}
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Clipped Top Layer: BEFORE (Intake Damage) */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  clipPath: `inset(0 ${100 - sliderPercent}% 0 0)`,
                }}
              >
                <img
                  src={activeCase.beforeImage}
                  alt={`Before repair: ${activeCase.title}`}
                  draggable={false}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Labels */}
              <div className="pointer-events-none absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/85 backdrop-blur-md border border-white/15 text-[11px] font-mono-tech uppercase tracking-wider font-semibold text-white">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                Before • Intake
              </div>
              <div className="pointer-events-none absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/85 backdrop-blur-md border border-white/15 text-[11px] font-mono-tech uppercase tracking-wider font-semibold text-white">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                After • Delivered
              </div>

              {/* Vertical Machined Divider + Handle */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-white shadow-[0_0_16px_rgba(0,0,0,0.65)]"
                style={{ left: `${sliderPercent}%` }}
              >
                <div
                  className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-slate-950 shadow-[0_6px_22px_rgba(15,23,42,0.45)] border-2 border-slate-950 flex items-center justify-center transition-transform ${
                    isDragging ? 'scale-110' : 'scale-100'
                  }`}
                >
                  <MoveHorizontal className="w-5 h-5 text-accent" />
                </div>
              </div>

              {/* Bottom Caption Strip */}
              <div className="pointer-events-none absolute bottom-3.5 inset-x-3.5 z-10 hidden sm:flex items-center justify-between gap-4">
                <div className="max-w-[46%] px-3 py-1.5 rounded-lg bg-slate-950/80 backdrop-blur-md text-[11px] text-slate-200 border border-white/10 truncate">
                  {activeCase.beforeCaption}
                </div>
                <div className="max-w-[46%] px-3 py-1.5 rounded-lg bg-slate-950/80 backdrop-blur-md text-[11px] text-slate-200 border border-white/10 truncate text-right">
                  {activeCase.afterCaption}
                </div>
              </div>
            </div>

            {/* Quick Snap Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="text-xs text-slate-500 font-medium">
                Tip: Drag horizontally or use Left / Right arrow keys to compare.
              </p>
              <div className="inline-flex items-center gap-1.5">
                {[
                  { label: 'Show Before', value: 92 },
                  { label: '50 / 50 Split', value: 50 },
                  { label: 'Show After', value: 8 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setSliderPercent(preset.value)}
                    className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Repair Dossier Card */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-xs flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-accent-soft text-accent-dark border border-accent-soft">
                  {activeCase.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-accent" />
                  {activeCase.turnaround}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-slate-950 leading-snug">
                  {activeCase.title}
                </h3>
                <p className="font-mono-tech text-xs text-slate-500 mt-1.5">
                  {activeCase.vehicle}
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{activeCase.repairNotes}</p>

              {/* Scope Tags */}
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-widest text-slate-400 font-semibold mb-2.5">
                  Operations Completed
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeCase.scopeTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-medium border border-slate-200/80"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Outcome Note */}
              <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-slate-900 mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-accent" />
                  Claim &amp; Delivery Note
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{activeCase.insurerNote}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenEstimate(mapCategoryToService(activeCase.category))}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-accent shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <span>Have Similar Damage? Get Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
