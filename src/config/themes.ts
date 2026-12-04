export type ThemeKey = 'crimson-carbon' | 'amber-steel' | 'cobalt-blueprint';

export interface ThemePalette {
  id: ThemeKey;
  label: string;
  description: string;
  swatchHex: string;
  accentHex: string;
  accentHoverHex: string;
  accentSoftHex: string;
  accentBorderHex: string;
  accentTextHex: string;
  accentOnDarkHex: string;
  ringHex: string;
  gradientFrom: string;
  gradientTo: string;
}

export const SHOP_THEMES: Record<ThemeKey, ThemePalette> = {
  'crimson-carbon': {
    id: 'crimson-carbon',
    label: 'American Crimson',
    description: 'Heritage collision crimson & architectural carbon',
    swatchHex: '#C81E2B',
    accentHex: '#C81E2B',
    accentHoverHex: '#A51621',
    accentSoftHex: '#FEF2F2',
    accentBorderHex: '#FECACA',
    accentTextHex: '#991B1B',
    accentOnDarkHex: '#F87171',
    ringHex: 'rgba(200, 30, 43, 0.28)',
    gradientFrom: '#C81E2B',
    gradientTo: '#991B1B',
  },
  'amber-steel': {
    id: 'amber-steel',
    label: 'Precision Amber',
    description: 'Shop-floor amber brass & dark steel slate',
    swatchHex: '#D97706',
    accentHex: '#D97706',
    accentHoverHex: '#B45309',
    accentSoftHex: '#FFFBEB',
    accentBorderHex: '#FDE68A',
    accentTextHex: '#92400E',
    accentOnDarkHex: '#FBBF24',
    ringHex: 'rgba(217, 119, 6, 0.28)',
    gradientFrom: '#D97706',
    gradientTo: '#B45309',
  },
  'cobalt-blueprint': {
    id: 'cobalt-blueprint',
    label: 'Blueprint Cobalt',
    description: 'OEM engineering cobalt & precision silver',
    swatchHex: '#1D4ED8',
    accentHex: '#1D4ED8',
    accentHoverHex: '#1E40AF',
    accentSoftHex: '#EFF6FF',
    accentBorderHex: '#BFDBFE',
    accentTextHex: '#1E40AF',
    accentOnDarkHex: '#60A5FA',
    ringHex: 'rgba(29, 78, 216, 0.28)',
    gradientFrom: '#1D4ED8',
    gradientTo: '#1E3A8A',
  },
};
