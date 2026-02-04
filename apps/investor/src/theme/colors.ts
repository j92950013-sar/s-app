/**
 * Investor App Colors - Institutional Finance & HDFC Hybrid
 * Brand Blue: #1D62B5 (Core Identity)
 * Action Blue: #003766 (Primary Interactions)
 * Pale Blue: #F0F6FA (Subtle Backgrounds)
 * Text: #0B2545 (Deep Navy for text instead of pure black)
 */
export const colors = {
    // Brand Colors
    brandBlue: '#1D62B5', // Main Card Background
    brandGradientStart: '#1D62B5',
    brandGradientEnd: '#154A8A', // Darker shade for gradient effect

    actionBlue: '#003766', // Icons, Navbar, Headers
    actionBlueHover: '#00294D',
    brandHighlight: '#0056b3', // Brighter blue for highlights

    paleBlue: '#F0F6FA', // Very subtle blue tint for backgrounds
    paleBlueStrong: '#DCEBF5', // Slightly darker for interaction states (buttons)
    actionIconBg: '#E1F5FE', // Light background for grid icons

    // Backgrounds
    white: '#FFFFFF',
    offWhite: '#F7F9FC', // Cool grey-ish white for app background
    surface: '#FFFFFF',

    // Text Hierarchy
    textPrimary: '#0C2237', // Deep Midnight Blue (High Contrast)
    textSecondary: '#526A82', // Blue-Grey (Medium Contrast)
    textTertiary: '#8E9EAC', // Light Blue-Grey (Low Contrast)

    // Status Colors (Muted/Professional)
    success: '#008548', // Deep Emerald
    successBg: '#E0F2E9',
    warning: '#F59E0B',
    warningBg: '#FFFBEB',
    error: '#D32F2F',
    errorBg: '#FEECEC',
    info: '#003766',
    infoBg: '#E3F2FD',

    // Borders & Dividers
    border: '#E2E8F0', // Light cool grey
    borderDark: '#CBD5E1', // Medium cool grey
    divider: '#F1F5F9', // Very light divider
} as const;
