// Design tokens sampled from Figma "round 1_troveo" › frame 1 (412 × 3661).
export const colors = {
  pageBg: '#F6F7F6',
  surface: '#EEECEB', // card bodies (offers, popular, treasure trove, explore banner)
  white: '#FFFFFF',
  moreBg: '#F5F7F2',

  textPrimary: '#221E16',
  heading: '#212322',
  textSecondary: '#51565A',
  textMuted: '#787C7E',
  placeholder: '#7A7E81',
  chevronBg: '#51565A',

  link: '#0163BE',
  teal: '#2B9683',
  urgent: '#F05828',
  sky: '#5E9AF9',

  yellow: '#FFC300',
  ctaYellow: '#FFBD02',
  navy: '#114088',

  brand: {
    mcdonaldsYellow: '#FFBC0F',
    nintendoBlue: '#4A5DCE',
    nearbyRed: '#EA0001',
    nearbyBlue: '#165195',
    nearbyGreen: '#02754B',
    nearbyPurple: '#4A5DCE',
    alo: '#F3F5A3',
    lululemon: '#000000',
    marcJacobs: '#D09555',
    sephora: '#231F20',
    walmart: '#0052E2',
    gap: '#2B2B2B',
  },
  pill: { yellow: '#FDBB21', mint: '#D4E9E2', red: '#E60013', white: '#FFFFFF' },
} as const;

export const fonts = {
  poppins: {
    regular: 'Poppins_400Regular',
    medium: 'Poppins_500Medium',
    semibold: 'Poppins_600SemiBold',
    bold: 'Poppins_700Bold',
  },
  inter: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semibold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
  },
} as const;

export const layout = { screenWidth: 412, gutter: 16 } as const;

export const radius = { sm: 8, md: 12, lg: 20, xl: 24, pill: 999 } as const;

export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  soft: {
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
} as const;
