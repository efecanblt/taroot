export const theme = {
  colors: {
    // Brand Colors
    primary: '#9B59B6',      // Purple (mystical)
    primaryDark: '#7D3C98',
    primaryLight: '#BB8FCE',

    secondary: '#F39C12',    // Gold (divine)
    secondaryDark: '#D68910',
    secondaryLight: '#F8C471',

    accent: '#3498DB',       // Blue (cosmic)

    // Backgrounds
    background: '#0F0F1E',   // Deep dark blue
    backgroundSecondary: '#1A1A2E',
    backgroundTertiary: '#16213E',

    card: '#1E1E2E',
    cardHighlight: '#252535',

    // Text
    text: '#F8F9FA',
    textSecondary: '#ADB5BD',
    textTertiary: '#6C757D',

    // Status
    success: '#2ECC71',
    error: '#E74C3C',
    warning: '#F39C12',
    info: '#3498DB',

    // UI Elements
    border: '#2E2E3E',
    borderLight: '#3E3E4E',
    divider: '#252535',

    // Overlay
    overlay: 'rgba(15, 15, 30, 0.9)',
    overlayLight: 'rgba(15, 15, 30, 0.7)',
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    round: 9999,
  },

  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
    xxxl: 40,
  },

  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },

  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.30,
      shadowRadius: 4.65,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.35,
      shadowRadius: 6.27,
      elevation: 8,
    },
  },
} as const;

export type Theme = typeof theme;
