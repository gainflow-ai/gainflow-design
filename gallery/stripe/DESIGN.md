# Stripe · DESIGN.md

Source: [stripe.com](https://stripe.com/) · 2026-12-21 · Extracted by Gainflow

## Visual Overview

Light-first interface pairing `#ffffff` surfaces with `#000000` ink, anchored by `#533afd` primary actions. Controls use `rounded` geometry (`4px`) with `sohne` typography.

- **Theme Polarity:** Light-first
- **Primary Brand Accent:** `#533afd`
- **Surface & Ink:** `#ffffff` / `#000000`
- **Component Character:** `rounded` controls (`border-radius: 4px`)
- **Font Pairing:** Display `sohne`, Body `sohne`, Mono `ui-monospace, SFMono-Regular, Menlo, monospace`

## Theme & Color Tokens

- **Theme Mode:** Light-first (`light_first`)

| Role | Hex | CSS Variable | Tailwind v4 Token |
| --- | --- | --- | --- |
| Background | `#ffffff` | `--brand-bg` | `--color-brand-bg` |
| Text | `#000000` | `--brand-text` | `--color-brand-text` |
| Primary | `#533afd` | `--brand-primary` | `--color-brand-primary` |
| Button Background | `#533afd` | `--brand-button-bg` | `--color-brand-button-bg` |
| Button Text | `#ffffff` | `--brand-button-text` | `--color-brand-button-text` |

```css
:root {
  --brand-bg: #ffffff;
  --brand-text: #000000;
  --brand-primary: #533afd;
  --brand-button-bg: #533afd;
  --brand-button-text: #ffffff;
  --brand-radius: 4px;
}

@theme {
  --color-brand-bg: #ffffff;
  --color-brand-text: #000000;
  --color-brand-primary: #533afd;
  --color-brand-button-bg: #533afd;
  --color-brand-button-text: #ffffff;
  --radius-brand: 4px;
}
```

- **Detected Palette:** `#533afd` (primary), `#ffffff` (background), `#000000` (text)

## Typography & Components

- **sohne** (`css`)
- **Heading / Display:** `sohne`
- **Body:** `sohne`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (`system fallback`)

| Level | Font | Size / Line Height | Weight | Tracking |
| --- | --- | --- | --- | --- |
| H1 | sohne | 48px / 1.1 | 700 | -0.02em |
| H2 | sohne | 36px / 1.15 | 600 | -0.02em |
| H3 | sohne | 24px / 1.25 | 600 | -0.01em |
| H4 | sohne | 20px / 1.3 | 600 | 0 |
| H5 | sohne | 18px / 1.4 | 600 | 0 |
| H6 | sohne | 14px / 1.4 | 600 | 0.02em |
| Body | sohne | 16px / 1.6 | 400 | 0 |
| Mono | ui-monospace, SFMono-Regular, Menlo, monospace | 14px / 1.5 | 400 | 0 |

## Radii & Button Shapes

- **Button Shape:** `rounded` (border-radius: `4px`)

| Component | Border Radius |
| --- | --- |
| Primary Button | `4px` |
| Input | `4px` |
| Card | `calc(4px * 1.5)` |
| Badge | `9999px` |

```css
.btn-primary {
  background-color: var(--brand-button-bg, #533afd);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 4px);
}
```
