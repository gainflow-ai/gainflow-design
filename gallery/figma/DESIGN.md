# Figma · DESIGN.md

Source: [figma.com](https://figma.com/) · 2026-12-21 · Extracted by Gainflow

## Visual Overview

Light-first interface pairing `#ffffff` surfaces with `#000000` ink, anchored by `#000000` primary actions. Controls use `rounded` geometry (`8px`) with `figmaSans` typography.

- **Theme Polarity:** Light-first
- **Primary Brand Accent:** `#000000`
- **Surface & Ink:** `#ffffff` / `#000000`
- **Component Character:** `rounded` controls (`border-radius: 8px`)
- **Font Pairing:** Display `figmaSans`, Body `figmaSans`, Mono `ui-monospace, SFMono-Regular, Menlo, monospace`

## Theme & Color Tokens

- **Theme Mode:** Light-first (`light_first`)

| Role | Hex | CSS Variable | Tailwind v4 Token |
| --- | --- | --- | --- |
| Background | `#ffffff` | `--brand-bg` | `--color-brand-bg` |
| Text | `#000000` | `--brand-text` | `--color-brand-text` |
| Button Background | `#000000` | `--brand-button-bg` | `--color-brand-button-bg` |
| Button Text | `#ffffff` | `--brand-button-text` | `--color-brand-button-text` |

```css
:root {
  --brand-bg: #ffffff;
  --brand-text: #000000;
  --brand-button-bg: #000000;
  --brand-button-text: #ffffff;
  --brand-radius: 8px;
}

@theme {
  --color-brand-bg: #ffffff;
  --color-brand-text: #000000;
  --color-brand-button-bg: #000000;
  --color-brand-button-text: #ffffff;
  --radius-brand: 8px;
}
```

- **Detected Palette:** `#ffffff` (background), `#000000` (text)

## Typography & Components

- **figmaSans** (`css`)
- **Heading / Display:** `figmaSans`
- **Body:** `figmaSans`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (`system fallback`)

| Level | Font | Size / Line Height | Weight | Tracking |
| --- | --- | --- | --- | --- |
| H1 | figmaSans | 48px / 1.1 | 700 | -0.02em |
| H2 | figmaSans | 36px / 1.15 | 600 | -0.02em |
| H3 | figmaSans | 24px / 1.25 | 600 | -0.01em |
| H4 | figmaSans | 20px / 1.3 | 600 | 0 |
| H5 | figmaSans | 18px / 1.4 | 600 | 0 |
| H6 | figmaSans | 14px / 1.4 | 600 | 0.02em |
| Body | figmaSans | 16px / 1.6 | 400 | 0 |
| Mono | ui-monospace, SFMono-Regular, Menlo, monospace | 14px / 1.5 | 400 | 0 |

## Radii & Button Shapes

- **Button Shape:** `rounded` (border-radius: `8px`)

| Component | Border Radius |
| --- | --- |
| Primary Button | `8px` |
| Input | `8px` |
| Card | `12px` |
| Badge | `9999px` |

```css
.btn-primary {
  background-color: var(--brand-button-bg, #000000);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 8px);
}
```
