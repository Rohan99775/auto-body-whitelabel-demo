import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sliders, X, RotateCcw, Copy, Check, Building2, Palette } from 'lucide-react';
import {
  SAMPLE_SHOP_PRESETS,
  type ShopConfig,
  type ShopPreset,
} from '../config/shopConfig';
import { SHOP_THEMES, type ThemeKey } from '../config/themes';

interface PreviewConfiguratorProps {
  open: boolean;
  onToggle: () => void;
  config: ShopConfig;
  onUpdateField: (updates: {
    shopName?: string;
    city?: string;
    state?: string;
    phoneDisplay?: string;
    theme?: ThemeKey;
  }) => void;
  onApplyPreset: (preset: ShopPreset) => void;
  onReset: () => void;
}

export const PreviewConfigurator: React.FC<PreviewConfiguratorProps> = ({
  open,
  onToggle,
  config,
  onUpdateField,
  onApplyPreset,
  onReset,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyJson = async () => {
    const exportPayload = {
      theme: config.theme,
      brand: {
        shopName: config.brand.shopName,
        shortMark: config.brand.shortMark,
      },
      contact: {
        city: config.contact.city,
        state: config.contact.state,
        phoneDisplay: config.contact.phoneDisplay,
        addressLine1: config.contact.addressLine1,
        email: config.contact.email,
      },
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(exportPayload, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed bottom-20 md:bottom-5 right-4 z-40">
      {/* Subtle Non-Intrusive Trigger Pill (Collapsed by Default) */}
      {!open && (
        <button
          type="button"
          onClick={onToggle}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-950/92 hover:bg-slate-900 text-slate-200 border border-slate-700/90 shadow-lg backdrop-blur-md text-xs font-semibold transition cursor-pointer"
          title="Open White-Label Preview Configurator"
        >
          <span className="w-2 h-2 rounded-full bg-accent-static" />
          <Sliders className="w-3.5 h-3.5 text-slate-300" />
          <span>Demo Preview Mode</span>
        </button>
      )}

      {/* Expandable White-Label Configurator Card */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-[330px] sm:w-[360px] rounded-2xl bg-slate-950 text-white border border-slate-700/90 shadow-2xl overflow-hidden"
            aria-label="White-Label Demo Configurator"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-accent-on-dark" />
                <div>
                  <p className="font-display font-bold text-sm leading-none">
                    White-Label Preview
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Live prospect customization
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggle}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                aria-label="Collapse preview configurator"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
              {/* Sample Shop Presets */}
              <div>
                <p className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-slate-400 font-semibold mb-2">
                  <Building2 className="w-3 h-3 text-accent-on-dark" />
                  <span>Quick Sample Shops</span>
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {SAMPLE_SHOP_PRESETS.map((preset) => {
                    const isCurrent =
                      config.brand.shopName === preset.shopName &&
                      config.contact.city === preset.city;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => onApplyPreset(preset)}
                        className={`px-3 py-2 rounded-xl text-left text-xs border transition flex items-center justify-between cursor-pointer ${
                          isCurrent
                            ? 'bg-slate-800 border-slate-600 text-white font-semibold'
                            : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-900 hover:text-white'
                        }`}
                      >
                        <span>
                          {preset.shopName}{' '}
                          <span className="text-slate-400 font-normal">
                            ({preset.city}, {preset.state})
                          </span>
                        </span>
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: SHOP_THEMES[preset.theme].swatchHex }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Brand Inputs */}
              <div className="space-y-2.5">
                <p className="font-mono-tech text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                  Customize Prospect Details
                </p>
                <div>
                  <label
                    htmlFor="cfg-shop-name"
                    className="block text-[11px] text-slate-400 mb-1"
                  >
                    Shop Name
                  </label>
                  <input
                    id="cfg-shop-name"
                    type="text"
                    value={config.brand.shopName}
                    onChange={(e) => onUpdateField({ shopName: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-slate-500"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label htmlFor="cfg-city" className="block text-[11px] text-slate-400 mb-1">
                      City
                    </label>
                    <input
                      id="cfg-city"
                      type="text"
                      value={config.contact.city}
                      onChange={(e) => onUpdateField({ city: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-slate-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="cfg-state" className="block text-[11px] text-slate-400 mb-1">
                      State
                    </label>
                    <input
                      id="cfg-state"
                      type="text"
                      maxLength={2}
                      value={config.contact.state}
                      onChange={(e) => onUpdateField({ state: e.target.value.toUpperCase() })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white uppercase focus:outline-none focus:border-slate-500"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="cfg-phone" className="block text-[11px] text-slate-400 mb-1">
                    Shop Phone
                  </label>
                  <input
                    id="cfg-phone"
                    type="text"
                    value={config.contact.phoneDisplay}
                    onChange={(e) => onUpdateField({ phoneDisplay: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono-tech text-white focus:outline-none focus:border-slate-500"
                  />
                </div>
              </div>

              {/* Accent Theme Selector */}
              <div>
                <p className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-slate-400 font-semibold mb-2">
                  <Palette className="w-3 h-3 text-accent-on-dark" />
                  <span>Accent Theme</span>
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(SHOP_THEMES) as ThemeKey[]).map((key) => {
                    const palette = SHOP_THEMES[key];
                    const active = config.theme === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onUpdateField({ theme: key })}
                        className={`p-2 rounded-xl border text-center transition cursor-pointer ${
                          active
                            ? 'bg-slate-800 border-white text-white'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <span
                          className="block w-5 h-5 rounded-full mx-auto mb-1.5 ring-2 ring-white/20"
                          style={{ backgroundColor: palette.swatchHex }}
                        />
                        <span className="block text-[10px] font-semibold leading-tight">
                          {palette.label.split(' ')[1]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 border-t border-slate-800 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white text-slate-950 hover:bg-slate-200 text-xs font-semibold transition cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Config Copied' : 'Copy Config'}</span>
                </button>
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 transition cursor-pointer"
                  title="Reset to default sample shop"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
};
