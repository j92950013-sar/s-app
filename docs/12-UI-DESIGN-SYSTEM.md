# 12 — UI DESIGN SYSTEM

## Design Philosophy
Old-world banking aesthetic. Think J.P. Morgan letterhead, not fintech neon. White backgrounds, navy accents, serif headings, no gradients, no rounded bubbly shapes, no modern texture.

## Colors
```typescript
export const colors = {
  // Primary
  navy: '#0A1628',            // Primary brand — headers, CTAs
  navyLight: '#1B2B44',       // Hover/pressed state
  navyDark: '#050D1A',        // Extra dark accents
  
  // Accent
  gold: '#B8860B',            // Rank badges, premium indicators
  goldLight: '#D4A843',       // Gold hover
  
  // Backgrounds
  white: '#FFFFFF',           // Primary background
  offWhite: '#F8F9FA',        // Card backgrounds, sections
  cream: '#FAF8F5',           // Subtle warm background
  
  // Text
  textPrimary: '#1A1A1A',    // Body text
  textSecondary: '#6B7280',  // Secondary/muted text
  textTertiary: '#9CA3AF',   // Placeholder text
  
  // Status
  success: '#166534',         // Dark green (not neon)
  successBg: '#F0FDF4',
  warning: '#92400E',         // Dark amber
  warningBg: '#FFFBEB',
  error: '#991B1B',           // Dark red
  errorBg: '#FEF2F2',
  info: '#1E40AF',            // Dark blue
  infoBg: '#EFF6FF',
  
  // Borders
  border: '#E5E7EB',         // Light gray borders
  borderDark: '#D1D5DB',     // Darker borders
  
  // Misc
  divider: '#F3F4F6',
  overlay: 'rgba(0,0,0,0.5)',
};
```

## Typography
```typescript
export const typography = {
  // Serif for headings (old banking feel)
  heading: {
    fontFamily: 'Georgia',    // Or 'Playfair Display' if custom font loaded
    h1: { fontSize: 28, lineHeight: 36, fontWeight: '700' as const },
    h2: { fontSize: 22, lineHeight: 28, fontWeight: '700' as const },
    h3: { fontSize: 18, lineHeight: 24, fontWeight: '600' as const },
    h4: { fontSize: 16, lineHeight: 22, fontWeight: '600' as const },
  },
  
  // Sans-serif for body (clean readability)
  body: {
    fontFamily: 'System',     // SF Pro (iOS) / Roboto (Android)
    large: { fontSize: 16, lineHeight: 24 },
    regular: { fontSize: 14, lineHeight: 20 },
    small: { fontSize: 12, lineHeight: 16 },
    caption: { fontSize: 10, lineHeight: 14 },
  },
  
  // Monospace for codes, numbers
  mono: {
    fontFamily: 'Courier',
    regular: { fontSize: 14, lineHeight: 20 },
  },
};
```

## Spacing
```typescript
export const spacing = {
  xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32,
  screenPadding: 20,
  cardPadding: 16,
  sectionGap: 24,
};
```

## Component Styles

### Buttons
- **Primary:** Navy background, white text, no border-radius (sharp corners or max 4px)
- **Secondary:** White background, navy border 1px, navy text
- **Danger:** Dark red background, white text
- **Size:** Height 48px (touch target), full-width on forms

### Cards
- White background, 1px border (#E5E7EB), no shadow (or very subtle 1px shadow)
- No rounded corners or max 4px border-radius
- Padding: 16px

### Inputs
- Height: 48px
- Border: 1px solid #D1D5DB
- Border-radius: 4px (max)
- Focus: Border color → navy
- Label above input (not floating)
- Error message in red below input

### Status Badges
```
Draft:          ○ Gray background, gray text
In Progress:    ◐ Blue background, white text
Pending Review: ◑ Amber background, dark text
Approved:       ● Green background, white text
Rejected:       ✕ Red background, white text
```
