# Vercel · DESIGN.md

Source: [vercel.com](https://vercel.com/) · 2026-12-21 · Extracted by Gainflow

## Visual Overview

Light-first interface pairing `#fafafa` surfaces with `#171717` ink, anchored by `#171717` primary actions. Controls use `pill` geometry (`9999px`) with `Geist Sans` typography.

- **Theme Polarity:** Light-first
- **Primary Brand Accent:** `#171717`
- **Surface & Ink:** `#fafafa` / `#171717`
- **Component Character:** `pill` controls (`border-radius: 9999px`)
- **Font Pairing:** Display `Geist Sans`, Body `Geist Sans`, Mono `ui-monospace, SFMono-Regular, Menlo, monospace`

## Theme & Color Tokens

- **Theme Mode:** Light-first (`light_first`)

| Role | Hex | CSS Variable | Tailwind v4 Token |
| --- | --- | --- | --- |
| Background | `#fafafa` | `--brand-bg` | `--color-brand-bg` |
| Text | `#171717` | `--brand-text` | `--color-brand-text` |
| Button Background | `#171717` | `--brand-button-bg` | `--color-brand-button-bg` |
| Button Text | `#ffffff` | `--brand-button-text` | `--color-brand-button-text` |

```css
:root {
  --brand-bg: #fafafa;
  --brand-text: #171717;
  --brand-button-bg: #171717;
  --brand-button-text: #ffffff;
  --brand-radius: 9999px;
}

@theme {
  --color-brand-bg: #fafafa;
  --color-brand-text: #171717;
  --color-brand-button-bg: #171717;
  --color-brand-button-text: #ffffff;
  --radius-brand: 9999px;
}
```

- **Detected Palette:** `#fafafa` (background), `#171717` (text)

## Typography & Components

- **Geist Sans** (`css`)
- **Heading / Display:** `Geist Sans`
- **Body:** `Geist Sans`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (`system fallback`)

| Level | Font | Size / Line Height | Weight | Tracking |
| --- | --- | --- | --- | --- |
| H1 | Geist Sans | 48px / 1.1 | 700 | -0.02em |
| H2 | Geist Sans | 36px / 1.15 | 600 | -0.02em |
| H3 | Geist Sans | 24px / 1.25 | 600 | -0.01em |
| H4 | Geist Sans | 20px / 1.3 | 600 | 0 |
| H5 | Geist Sans | 18px / 1.4 | 600 | 0 |
| H6 | Geist Sans | 14px / 1.4 | 600 | 0.02em |
| Body | Geist Sans | 16px / 1.6 | 400 | 0 |
| Mono | ui-monospace, SFMono-Regular, Menlo, monospace | 14px / 1.5 | 400 | 0 |

## Radii & Button Shapes

- **Button Shape:** `pill` (border-radius: `9999px`)

| Component | Border Radius |
| --- | --- |
| Primary Button | `9999px` |
| Input | `12px` |
| Card | `16px` |
| Badge | `9999px` |

```css
.btn-primary {
  background-color: var(--brand-button-bg, #171717);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 9999px);
}
```
