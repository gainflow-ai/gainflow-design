# Notion · DESIGN.md

Source: [notion.so](https://notion.so/) · 2026-12-21 · Extracted by Gainflow

## Visual Overview

Light-first interface pairing `#ffffff` surfaces with `#000000` ink, anchored by `#000000` primary actions. Controls use `pill` geometry (`9999px`) with `Die Grotesk` typography.

- **Theme Polarity:** Light-first
- **Primary Brand Accent:** `#000000`
- **Surface & Ink:** `#ffffff` / `#000000`
- **Component Character:** `pill` controls (`border-radius: 9999px`)
- **Font Pairing:** Display `Die Grotesk`, Body `Die Grotesk`, Mono `ui-monospace, SFMono-Regular, Menlo, monospace`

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
  --brand-radius: 9999px;
}

@theme {
  --color-brand-bg: #ffffff;
  --color-brand-text: #000000;
  --color-brand-button-bg: #000000;
  --color-brand-button-text: #ffffff;
  --radius-brand: 9999px;
}
```

- **Detected Palette:** `#ffffff` (background), `#000000` (text)

## Typography & Components

- **Die Grotesk** (`css`)
- **Heading / Display:** `Die Grotesk`
- **Body:** `Die Grotesk`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (`system fallback`)

| Level | Font | Size / Line Height | Weight | Tracking |
| --- | --- | --- | --- | --- |
| H1 | Die Grotesk | 48px / 1.1 | 700 | -0.02em |
| H2 | Die Grotesk | 36px / 1.15 | 600 | -0.02em |
| H3 | Die Grotesk | 24px / 1.25 | 600 | -0.01em |
| H4 | Die Grotesk | 20px / 1.3 | 600 | 0 |
| H5 | Die Grotesk | 18px / 1.4 | 600 | 0 |
| H6 | Die Grotesk | 14px / 1.4 | 600 | 0.02em |
| Body | Die Grotesk | 16px / 1.6 | 400 | 0 |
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
  background-color: var(--brand-button-bg, #000000);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 9999px);
}
```
