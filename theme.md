# Theme Configuration Guide

This document provides instructions for modifying the app's theme, including colors, and design tokens.

## Overview

The theming system uses CSS variables with NativeWind (Tailwind CSS for React Native). Theme values are defined in `theme.ts` and consumed via Tailwind classes.

> **⚠️ IMPORTANT: Fonts are NOT supported.** Do not require, import, or export custom fonts from `theme.ts`. The renderer does not support custom font loading. Use only the default system fonts.

**Key files:**

- `theme.ts` - Theme variables (colors, radius)
- `tailwind.config.js` - Tailwind configuration mapping CSS variables to classes
- `components/ThemeProvider.tsx` - Theme context provider

---

## Modifying Colors

### File: `theme.ts`

Colors are defined as RGB space-separated values (e.g., `"255 255 255"` for white) to support Tailwind's alpha modifier.

### Light Theme Colors

```typescript
export const lightTheme = vars({
  '--background': '255 255 255', // Page background
  '--foreground': '23 23 23', // Primary text

  '--card': '255 255 255', // Card background
  '--card-foreground': '23 23 23', // Card text

  '--primary': '24 24 27', // Primary buttons/actions
  '--primary-foreground': '250 250 250', // Text on primary

  '--secondary': '244 244 245', // Secondary buttons
  '--secondary-foreground': '24 24 27', // Text on secondary

  '--muted': '244 244 245', // Muted backgrounds
  '--muted-foreground': '113 113 122', // Subtle text

  '--accent': '244 244 245', // Accent highlights
  '--accent-foreground': '24 24 27', // Text on accent

  '--destructive': '220 38 38', // Error/danger actions

  '--border': '228 228 231', // Borders
  '--input': '228 228 231', // Input backgrounds
  '--ring': '161 161 170', // Focus rings
});
```

### Dark Theme Colors

```typescript
export const darkTheme = vars({
  '--background': '23 23 23', // Page background
  '--foreground': '250 250 250', // Primary text

  '--card': '30 30 30', // Card background
  '--card-foreground': '250 250 250', // Card text

  '--primary': '228 228 231', // Primary buttons
  '--primary-foreground': '24 24 27', // Text on primary

  // ... similar pattern for other colors
});
```

### How to Change a Color

1. **Pick your color** in hex format (e.g., `#3B82F6` for blue)
2. **Convert to RGB space-separated**: `59 130 246`
3. **Update the variable** in both `lightTheme` and `darkTheme`

**Example - Change primary color to blue:**

```typescript
// In lightTheme:
"--primary": "59 130 246",           // Blue (#3B82F6)
"--primary-foreground": "255 255 255", // White text on blue

// In darkTheme:
"--primary": "96 165 250",           // Lighter blue for dark mode
"--primary-foreground": "23 23 23",  // Dark text on light blue
```

### Color Conversion Reference

| Hex       | RGB Space-Separated |
| --------- | ------------------- |
| `#FFFFFF` | `255 255 255`       |
| `#000000` | `0 0 0`             |
| `#3B82F6` | `59 130 246`        |
| `#10B981` | `16 185 129`        |
| `#EF4444` | `239 68 68`         |
| `#F59E0B` | `245 158 11`        |
| `#8B5CF6` | `139 92 246`        |

---

## Semantic Color Tokens

| Token                  | Usage                      | Tailwind Class              |
| ---------------------- | -------------------------- | --------------------------- |
| `background`           | Page backgrounds           | `bg-background`             |
| `foreground`           | Primary text               | `text-foreground`           |
| `card`                 | Card/surface backgrounds   | `bg-card`                   |
| `card-foreground`      | Text on cards              | `text-card-foreground`      |
| `primary`              | Primary buttons, CTAs      | `bg-primary`                |
| `primary-foreground`   | Text on primary elements   | `text-primary-foreground`   |
| `secondary`            | Secondary buttons          | `bg-secondary`              |
| `secondary-foreground` | Text on secondary          | `text-secondary-foreground` |
| `muted`                | Muted/disabled backgrounds | `bg-muted`                  |
| `muted-foreground`     | Subtle/secondary text      | `text-muted-foreground`     |
| `accent`               | Accent highlights          | `bg-accent`                 |
| `accent-foreground`    | Text on accent             | `text-accent-foreground`    |
| `destructive`          | Error/danger states        | `bg-destructive`            |
| `border`               | Borders                    | `border-border`             |
| `input`                | Input field backgrounds    | `bg-input`                  |
| `ring`                 | Focus rings                | `ring-ring`                 |

### Chart Colors

For data visualizations:

- `--chart-1` through `--chart-5`: Five distinct colors for charts
- Usage: `bg-chart-1`, `text-chart-2`, etc.

### Sidebar Colors (if using sidebar navigation)

- `--sidebar`, `--sidebar-foreground`
- `--sidebar-primary`, `--sidebar-primary-foreground`
- `--sidebar-accent`, `--sidebar-accent-foreground`
- `--sidebar-border`, `--sidebar-ring`

---

## Border Radius

The `--radius` variable controls the base border radius. All radius utilities scale from this base.

```typescript
"--radius": "10", // Base radius in pixels
```

**Tailwind mapping:**

- `rounded-sm` = `calc(var(--radius) * 0.5)` = 5px
- `rounded` / `rounded-md` = `var(--radius)` = 10px
- `rounded-lg` = `calc(var(--radius) * 1.5)` = 15px

**To change:** Update `--radius` in both `lightTheme` and `darkTheme`.

## Creating a Custom Theme

### Example: Blue Brand Theme

```typescript
// theme.ts

export const lightTheme = vars({
  '--radius': '12',

  // Blue-tinted backgrounds
  '--background': '248 250 252', // slate-50
  '--foreground': '15 23 42', // slate-900

  '--card': '255 255 255',
  '--card-foreground': '15 23 42',

  // Blue primary
  '--primary': '59 130 246', // blue-500
  '--primary-foreground': '255 255 255',

  // Light blue secondary
  '--secondary': '219 234 254', // blue-100
  '--secondary-foreground': '30 64 175', // blue-800

  '--muted': '241 245 249', // slate-100
  '--muted-foreground': '100 116 139', // slate-500

  '--accent': '219 234 254', // blue-100
  '--accent-foreground': '30 64 175',

  '--destructive': '239 68 68',

  '--border': '226 232 240', // slate-200
  '--input': '226 232 240',
  '--ring': '59 130 246', // blue-500
});

export const darkTheme = vars({
  '--radius': '12',

  '--background': '15 23 42', // slate-900
  '--foreground': '248 250 252', // slate-50

  '--card': '30 41 59', // slate-800
  '--card-foreground': '248 250 252',

  '--primary': '96 165 250', // blue-400
  '--primary-foreground': '15 23 42',

  '--secondary': '51 65 85', // slate-700
  '--secondary-foreground': '248 250 252',

  '--muted': '51 65 85',
  '--muted-foreground': '148 163 184', // slate-400

  '--accent': '51 65 85',
  '--accent-foreground': '248 250 252',

  '--destructive': '248 113 113', // red-400

  '--border': '51 65 85',
  '--input': '51 65 85',
  '--ring': '96 165 250',
});
```

---

## Quick Reference

### Change Primary Color

1. Open `theme.ts`
2. Find `"--primary"` in both `lightTheme` and `darkTheme`
3. Update RGB values
4. Update `"--primary-foreground"` for text contrast

### Change Border Radius

1. Open `theme.ts`
2. Find `"--radius"` in both themes
3. Update value (e.g., `"8"` for 8px, `"16"` for 16px)

### Add a New Color Token

1. Add variable to `lightTheme` and `darkTheme` in `theme.ts`
2. Add color mapping in `tailwind.config.js` under `theme.extend.colors`
3. Add to safelist pattern if needed

---

## Troubleshooting

### Dark mode not working?

- Ensure `ThemeProvider` wraps your app in `_layout.tsx`
- Check `darkMode: 'class'` is set in `tailwind.config.js`
