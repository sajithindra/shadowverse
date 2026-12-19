/**
 * Central color tokens matching src/style.css @theme.
 * Import this in TS/Vue/Three.js modules instead of hardcoding hex strings.
 */
export const THEME = {
  canvas: '#0A0A0C',
  surface: '#101012',
  surfaceElevated: '#17171B',
  borderSubtle: '#26262C',
  borderStrong: '#34343C',

  ink: '#F5F7FF',
  inkMuted: '#B8C0D9',
  inkDim: '#8992AA',

  cyan: '#38BDF8',
  blue: '#60A5FA',
  indigo: '#A5B4FC',
  teal: '#2DD4BF',
  rose: '#FB7185',
  amber: '#E5B869',
} as const
