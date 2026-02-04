/**
 * CITADEL Design System - Typography
 * Serif for headings (old banking), Sans-serif for body
 */

import { Platform } from 'react-native';

export const typography = {
  // Serif for headings (old banking feel)
  heading: {
    fontFamily: Platform.select({
      ios: 'Georgia',
      android: 'serif',
      default: 'Georgia',
    }),
    h1: { fontSize: 28, lineHeight: 36, fontWeight: '700' as const },
    h2: { fontSize: 22, lineHeight: 28, fontWeight: '700' as const },
    h3: { fontSize: 18, lineHeight: 24, fontWeight: '600' as const },
    h4: { fontSize: 16, lineHeight: 22, fontWeight: '600' as const },
  },

  // Sans-serif for body (clean readability)
  body: {
    fontFamily: Platform.select({
      ios: 'System',
      android: 'Roboto',
      default: 'System',
    }),
    large: { fontSize: 16, lineHeight: 24, fontWeight: '400' as const },
    regular: { fontSize: 14, lineHeight: 20, fontWeight: '400' as const },
    small: { fontSize: 12, lineHeight: 16, fontWeight: '400' as const },
    caption: { fontSize: 10, lineHeight: 14, fontWeight: '400' as const },
  },

  // Monospace for codes, numbers
  mono: {
    fontFamily: Platform.select({
      ios: 'Courier',
      android: 'monospace',
      default: 'Courier',
    }),
    regular: { fontSize: 14, lineHeight: 20, fontWeight: '400' as const },
  },
} as const;
