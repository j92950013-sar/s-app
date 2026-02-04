import { colors } from './colors';
import { typography } from './typography';

// Shared spacing from package, or local if needed. 
// Using basic spacing object for now to match structure
export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    sectionGap: 24,
    screenPadding: 16,
} as const;

export const theme = {
    colors,
    typography,
    spacing,
};

// Export individual objects for direct import
export { colors, typography };
