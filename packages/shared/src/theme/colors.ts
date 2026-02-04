/**
 * CITADEL Design System - Colors
 * HDFC Bank-inspired professional banking aesthetic
 */

export const colors = {
  // Primary Brand Colors
  brandBlue: '#1D62B5',      // Main card backgrounds (HDFC primary blue)
  actionBlue: '#003766',      // Icons, navbar, headers (Dark navy blue)
  paleBlue: '#ECF5FD',        // Icon backgrounds (Light blue)
  navy: '#0C2F54',            // Text - dark/midnight blue

  // Backgrounds
  white: '#FFFFFF',
  offWhite: '#F7F9FB',        // Screen backgrounds (very light blue-gray)
  cardBg: '#1D62B5',          // Card backgrounds

  // Text
  textPrimary: '#0C2F54',     // Main text (dark navy)
  textSecondary: '#546E7A',   // Secondary text (blue-gray)
  textTertiary: '#90A4AE',    // Muted text (light blue-gray)
  textOnCard: '#FFFFFF',      // White text on blue cards

  // Status
  success: '#008F53',         // Green for positive values
  successBg: '#E6F6EC',
  warning: '#F57F17',
  warningBg: '#FFF8E1',
  error: '#C62828',
  errorBg: '#FFEBEE',
  info: '#003766',
  infoBg: '#ECF5FD',

  // Borders
  border: '#E3E9EF',          // Light dividers
  borderDark: '#B0BEC5',

  // Misc
  divider: '#E3E9EF',
  overlay: 'rgba(12, 47, 84, 0.6)',  // Navy with transparency
  iconBg: '#ECF5FD',          // Light blue background for icons
} as const;

export type ColorName = keyof typeof colors;
