/**
 * Agent App Typography - HDFC Style (System Font/SF Pro)
 * 
 * Weights:
 * - Bold (700): Overview, Balance, Section Headers
 * - Semibold (600): Card Labels
 * - Medium (500): Button Labels
 * - Regular (400): Body text
 */
import { Platform } from 'react-native';

const fontFamily = Platform.select({
    ios: 'System', // SF Pro
    android: 'Roboto', // Closest Google match
    default: 'System',
});

export const typography = {
    heading: {
        fontFamily,
        h1: { fontSize: 32, lineHeight: 40, fontWeight: '700' as const }, // Balance
        h2: { fontSize: 24, lineHeight: 32, fontWeight: '700' as const }, // "Overview"
        h3: { fontSize: 20, lineHeight: 28, fontWeight: '600' as const }, // Section Titles
        h4: { fontSize: 16, lineHeight: 24, fontWeight: '600' as const }, // Card Labels
    },
    body: {
        fontFamily,
        large: { fontSize: 16, lineHeight: 24, fontWeight: '500' as const }, // Button Labels (Medium)
        regular: { fontSize: 14, lineHeight: 20, fontWeight: '400' as const }, // Standard Text
        small: { fontSize: 12, lineHeight: 16, fontWeight: '500' as const }, // Small Labels
        caption: { fontSize: 10, lineHeight: 14, fontWeight: '500' as const },
    },
    mono: {
        fontFamily: Platform.select({
            ios: 'Menlo',
            android: 'monospace',
            default: 'monospace',
        }),
        regular: { fontSize: 13, lineHeight: 18, fontWeight: '400' as const },
    },
} as const;
