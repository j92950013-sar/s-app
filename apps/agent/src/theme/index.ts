/**
 * Agent App Theme
 * Re-exports from shared package
 */

export * from './colors';
export * from './typography';
export { spacing } from '@citadel/shared'; // Keep shared spacing

import { colors } from './colors';
import { typography } from './typography';
import { spacing } from '@citadel/shared';

export const theme = {
    colors,
    typography,
    spacing,
} as const;

export type Theme = typeof theme;
