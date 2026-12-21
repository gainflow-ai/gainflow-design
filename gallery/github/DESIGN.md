# GitHub · DESIGN.md

Source: [github.com](https://github.com/) · 2026-12-21 · Extracted by Gainflow

## Visual Overview

Light-first interface pairing `#ffffff` surfaces with `#1f2328` ink, anchored by `#08872b` primary actions. Controls use `rounded` geometry (`6px`) with `Mona Sans` typography.

- **Theme Polarity:** Light-first
- **Primary Brand Accent:** `#08872b`
- **Surface & Ink:** `#ffffff` / `#1f2328`
- **Component Character:** `rounded` controls (`border-radius: 6px`)
- **Font Pairing:** Display `Mona Sans`, Body `Mona Sans`, Mono `ui-monospace, SFMono-Regular, Menlo, monospace`

## Theme & Color Tokens

- **Theme Mode:** Light-first (`light_first`)

| Role | Hex | CSS Variable | Tailwind v4 Token |
| --- | --- | --- | --- |
| Background | `#ffffff` | `--brand-bg` | `--color-brand-bg` |
| Text | `#1f2328` | `--brand-text` | `--color-brand-text` |
| Primary | `#08872b` | `--brand-primary` | `--color-brand-primary` |
| Button Background | `#08872b` | `--brand-button-bg` | `--color-brand-button-bg` |
| Button Text | `#ffffff` | `--brand-button-text` | `--color-brand-button-text` |

```css
:root {
  --brand-bg: #ffffff;
  --brand-text: #1f2328;
  --brand-primary: #08872b;
  --brand-button-bg: #08872b;
  --brand-button-text: #ffffff;
  --brand-radius: 6px;
}

@theme {
  --color-brand-bg: #ffffff;
  --color-brand-text: #1f2328;
  --color-brand-primary: #08872b;
  --color-brand-button-bg: #08872b;
  --color-brand-button-text: #ffffff;
  --radius-brand: 6px;
}
```

- **Detected Palette:** `#08872b` (primary), `#ffffff` (background), `#1f2328` (text)

## Typography & Components

- **Mona Sans** (`css`)
- **Heading / Display:** `Mona Sans`
- **Body:** `Mona Sans`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (`system fallback`)

| Level | Font | Size / Line Height | Weight | Tracking |
| --- | --- | --- | --- | --- |
| H1 | Mona Sans | 48px / 1.1 | 700 | -0.02em |
| H2 | Mona Sans | 36px / 1.15 | 600 | -0.02em |
| H3 | Mona Sans | 24px / 1.25 | 600 | -0.01em |
| H4 | Mona Sans | 20px / 1.3 | 600 | 0 |
| H5 | Mona Sans | 18px / 1.4 | 600 | 0 |
| H6 | Mona Sans | 14px / 1.4 | 600 | 0.02em |
| Body | Mona Sans | 16px / 1.6 | 400 | 0 |
| Mono | ui-monospace, SFMono-Regular, Menlo, monospace | 14px / 1.5 | 400 | 0 |

## Radii & Button Shapes

- **Button Shape:** `rounded` (border-radius: `6px`)

| Component | Border Radius |
| --- | --- |
| Primary Button | `6px` |
| Input | `6px` |
| Card | `calc(6px * 1.5)` |
| Badge | `9999px` |

```css
.btn-primary {
  background-color: var(--brand-button-bg, #08872b);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 6px);
}
```
