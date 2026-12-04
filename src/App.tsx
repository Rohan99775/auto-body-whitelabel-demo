import { useState, useEffect } from 'react';
import {
  DEFAULT_SHOP_CONFIG,
  type ShopConfig,
  type ShopPreset,
} from './config/shopConfig';
import { SHOP_THEMES, type ThemeKey } from './config/themes';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { InsuranceClaimsSection } from './components/InsuranceClaimsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ReviewsFaqSection } from './components/ReviewsFaqSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { EstimateDrawer } from './components/EstimateDrawer';
import { PreviewConfigurator } from './components/PreviewConfigurator';
import { MobileActionBar } from './components/MobileActionBar';

function deriveShortMark(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && w !== '&');
  if (words.length === 0) return 'AC';
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words
    .slice(0, 3)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function sanitizePhoneHref(display: string): string {
  const digits = display.replace(/\D/g, '');
  if (!digits) return 'tel:+14695550194';
  return digits.length === 10 ? `tel:+1${digits}` : `tel:+${digits}`;
}

export function App() {
  const [config, setConfig] = useState<ShopConfig>(DEFAULT_SHOP_CONFIG);
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [estimateServiceId, setEstimateServiceId] = useState<string | undefined>(undefined);
  const [configuratorOpen, setConfiguratorOpen] = useState(false);

  // Sync dynamic CSS theme tokens & browser page title whenever white-label config changes
  useEffect(() => {
    const palette = SHOP_THEMES[config.theme];
    const root = document.documentElement;
    root.style.setProperty('--shop-accent', palette.accentHex);
    root.style.setProperty('--shop-accent-hover', palette.accentHoverHex);
    root.style.setProperty('--shop-accent-soft', palette.accentSoftHex);
    root.style.setProperty('--shop-accent-border', palette.accentBorderHex);
    root.style.setProperty('--shop-accent-text', palette.accentTextHex);
    root.style.setProperty('--shop-accent-on-dark', palette.accentOnDarkHex);
    root.style.setProperty('--shop-ring', palette.ringHex);

    document.title = `${config.brand.shopName} | Auto Body & Collision Repair in ${config.contact.city}, ${config.contact.state}`;
  }, [config.theme, config.brand.shopName, config.contact.city, config.contact.state]);

  const handleOpenEstimate = (serviceId?: string) => {
    setEstimateServiceId(serviceId);
    setEstimateOpen(true);
  };

  const handleUpdateField = (updates: {
    shopName?: string;
    city?: string;
    state?: string;
    phoneDisplay?: string;
    theme?: ThemeKey;
  }) => {
    setConfig((prev) => {
      const nextShopName = updates.shopName !== undefined ? updates.shopName : prev.brand.shopName;
      const nextCity = updates.city !== undefined ? updates.city : prev.contact.city;
      const nextState = updates.state !== undefined ? updates.state : prev.contact.state;
      const nextPhone =
        updates.phoneDisplay !== undefined ? updates.phoneDisplay : prev.contact.phoneDisplay;

      return {
        ...prev,
        theme: updates.theme ?? prev.theme,
        brand: {
          ...prev.brand,
          shopName: nextShopName,
          shortMark: deriveShortMark(nextShopName),
        },
        contact: {
          ...prev.contact,
          city: nextCity,
          state: nextState,
          phoneDisplay: nextPhone,
          phoneHref: sanitizePhoneHref(nextPhone),
          regionLabel:
            updates.city !== undefined || updates.state !== undefined
              ? `Serving ${nextCity}, ${nextState} & Surrounding Metro Areas`
              : prev.contact.regionLabel,
        },
      };
    });
  };

  const handleApplyPreset = (preset: ShopPreset) => {
    setConfig((prev) => ({
      ...prev,
      theme: preset.theme,
      brand: {
        ...prev.brand,
        shopName: preset.shopName,
        shortMark: preset.shortMark,
      },
      contact: {
        ...prev.contact,
        city: preset.city,
        state: preset.state,
        zip: preset.zip,
        addressLine1: preset.addressLine1,
        phoneDisplay: preset.phoneDisplay,
        phoneHref: preset.phoneHref,
        email: preset.email,
        regionLabel: preset.regionLabel,
      },
    }));
  };

  const handleReset = () => {
    setConfig(DEFAULT_SHOP_CONFIG);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      <Navbar config={config} onOpenEstimate={handleOpenEstimate} />

      <main className="flex-1">
        <HeroSection config={config} onOpenEstimate={handleOpenEstimate} />
        <ServicesSection config={config} onOpenEstimate={handleOpenEstimate} />
        <InsuranceClaimsSection config={config} onOpenEstimate={handleOpenEstimate} />
        <BeforeAfterSection config={config} onOpenEstimate={handleOpenEstimate} />
        <ReviewsFaqSection config={config} />
        <ContactFooterSection
          config={config}
          onOpenEstimate={handleOpenEstimate}
          onOpenConfigurator={() => setConfiguratorOpen(true)}
        />
      </main>

      {/* Slide-Over Free Estimate & Damage Photo Upload Drawer */}
      <EstimateDrawer
        open={estimateOpen}
        initialServiceId={estimateServiceId}
        config={config}
        onClose={() => setEstimateOpen(false)}
      />

      {/* Non-Intrusive Collapsible White-Label Preview Configurator */}
      <PreviewConfigurator
        open={configuratorOpen}
        onToggle={() => setConfiguratorOpen((prev) => !prev)}
        config={config}
        onUpdateField={handleUpdateField}
        onApplyPreset={handleApplyPreset}
        onReset={handleReset}
      />

      {/* Mobile-First Sticky Click-to-Call & Estimate Bar */}
      <MobileActionBar config={config} onOpenEstimate={handleOpenEstimate} />
    </div>
  );
}

export default App;
