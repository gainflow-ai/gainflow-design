# Linear · DESIGN.md

Source: [linear.app](https://linear.app/) · 2026-12-21 · Extracted by Gainflow

## Visual Overview

Dark-first interface pairing `#08090b` surfaces with `#f7f8f8` ink, anchored by `#e5e5e6` primary actions. Controls use `pill` geometry (`9999px`) with `Inter` typography.

- **Theme Polarity:** Dark-first
- **Primary Brand Accent:** `#e5e5e6`
- **Surface & Ink:** `#08090b` / `#f7f8f8`
- **Component Character:** `pill` controls (`border-radius: 9999px`)
- **Font Pairing:** Display `Inter`, Body `Inter`, Mono `ui-monospace, SFMono-Regular, Menlo, monospace`

## Theme & Color Tokens

- **Theme Mode:** Dark-first (`dark_first`)

| Role | Hex | CSS Variable | Tailwind v4 Token |
| --- | --- | --- | --- |
| Background | `#08090b` | `--brand-bg` | `--color-brand-bg` |
| Text | `#f7f8f8` | `--brand-text` | `--color-brand-text` |
| Button Background | `#e5e5e6` | `--brand-button-bg` | `--color-brand-button-bg` |
| Button Text | `#08090a` | `--brand-button-text` | `--color-brand-button-text` |

```css
:root {
  --brand-bg: #08090b;
  --brand-text: #f7f8f8;
  --brand-button-bg: #e5e5e6;
  --brand-button-text: #08090a;
  --brand-radius: 9999px;
}

@theme {
  --color-brand-bg: #08090b;
  --color-brand-text: #f7f8f8;
  --color-brand-button-bg: #e5e5e6;
  --color-brand-button-text: #08090a;
  --radius-brand: 9999px;
}
```

- **Detected Palette:** `#08090b` (background), `#e5e5e6` (detected), `#f7f8f8` (text)

## Typography & Components

- **Inter** (`css`)
- **Heading / Display:** `Inter`
- **Body:** `Inter`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (`system fallback`)

| Level | Font | Size / Line Height | Weight | Tracking |
| --- | --- | --- | --- | --- |
| H1 | Inter | 48px / 1.1 | 700 | -0.02em |
| H2 | Inter | 36px / 1.15 | 600 | -0.02em |
| H3 | Inter | 24px / 1.25 | 600 | -0.01em |
| H4 | Inter | 20px / 1.3 | 600 | 0 |
| H5 | Inter | 18px / 1.4 | 600 | 0 |
| H6 | Inter | 14px / 1.4 | 600 | 0.02em |
| Body | Inter | 16px / 1.6 | 400 | 0 |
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
  background-color: var(--brand-button-bg, #e5e5e6);
  color: var(--brand-button-text, #08090a);
  border-radius: var(--brand-radius, 9999px);
}
```
