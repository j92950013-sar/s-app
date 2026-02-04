/**
 * Agent App Colors - HDFC Bank Style Replica
 * Brand Blue: #1D62B5
 * Action Blue: #003766
 * Icon Bg: #ECF5FD
 * Text Dark: #0C2F54
 * Background: #F7F9FB
 */
export const colors = {
    // Brand Colors
    brandBlue: '#1D62B5', // Main Card Background
    actionBlue: '#003766', // Icons, Navbar, Headers
    paleBlue: '#ECF5FD', // Icon Backgrounds

    // Standard mappings
    navy: '#0C2F54', // "Text (Dark)" / Midnight Blue
    navyLight: '#1D62B5', // Giving this the Brand Blue slot
    navyDark: '#003766', // Action Blue

    primary: '#1D62B5',
    primaryLight: '#ECF5FD',

    // Backgrounds
    white: '#FFFFFF',
    offWhite: '#F7F9FB', // "Background"
    cream: '#F7F9FB',

    // Text
    textPrimary: '#0C2F54', // Midnight Blue
    textSecondary: '#546E7A', // Muted Blue-Grey for secondary text
    textTertiary: '#90A4AE',

    // Status (Keeping standard for now, but usually they are sharper)
    success: '#008F53',
    successBg: '#E6F6EC',
    warning: '#F57F17',
    warningBg: '#FFF8E1',
    error: '#C62828',
    errorBg: '#FFEBEE',
    info: '#003766',
    infoBg: '#ECF5FD',

    // Borders
    border: '#E3E9EF', // Very light blue-grey
    borderDark: '#CFD8DC',
    divider: '#E3E9EF',
    overlay: 'rgba(12, 47, 84, 0.6)', // Navy overlay
} as const;
