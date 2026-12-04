import React from 'react';
import { Phone, Camera } from 'lucide-react';
import type { ShopConfig } from '../config/shopConfig';

interface MobileActionBarProps {
  config: ShopConfig;
  onOpenEstimate: (serviceId?: string) => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({
  config,
  onOpenEstimate,
}) => {
  return (
    <div className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-slate-950/95 backdrop-blur-md border-t border-slate-800 px-3 py-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.22)]">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={config.contact.phoneHref}
          className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm font-semibold active:scale-[0.98] transition"
        >
          <Phone className="w-4 h-4 text-accent-on-dark" />
          <span>Call Shop</span>
        </a>
        <button
          type="button"
          onClick={() => onOpenEstimate()}
          className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-white text-sm font-semibold shadow-sm active:scale-[0.98] transition cursor-pointer"
        >
          <Camera className="w-4 h-4" />
          <span>Free Estimate</span>
        </button>
      </div>
    </div>
  );
};
