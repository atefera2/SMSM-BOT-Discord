// The app's look: the same maroon, gold and Work Sans as the website redesign.

export const brand = {
  maroon: '#800000',
  maroonDeep: '#5C0000',
  gold: '#C5972C',
  goldHi: '#E3C179',
  goldLo: '#8A6514',
};

export const palette = {
  light: {
    bg: '#FBFBFD',
    card: '#FFFFFF',
    ink: '#1D1D1F',
    muted: '#6E6E73',
    line: '#E5E5EA',
    fill: '#F2F2F5', // quiet fills: chips, inputs
    tint: brand.maroon, // active tab, links
    eyebrow: brand.goldLo,
    parchment: '#F5F1E8',
  },
  dark: {
    bg: '#000000',
    card: '#1C1C1E',
    ink: '#F5F5F7',
    muted: '#98989D',
    line: '#38383A',
    fill: '#2C2C2E',
    tint: '#E07A76', // maroon lifted so it stays readable on black
    eyebrow: brand.goldHi,
    parchment: '#1C1A17',
  },
};

export type Palette = typeof palette.light;

export const font = {
  regular: 'WorkSans_400Regular',
  medium: 'WorkSans_500Medium',
  semibold: 'WorkSans_600SemiBold',
  scripture: 'Alice_400Regular',
};

export const radius = { card: 20, button: 999, field: 14 };
export const space = { page: 20, gap: 14 };
