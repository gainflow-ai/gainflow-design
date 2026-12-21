# Cursor · DESIGN.md

Source: [cursor.com](https://cursor.com/) · 2026-12-21 · Extracted by Gainflow

## Visual Overview

Light-first interface pairing `#f7f7f4` surfaces with `#26251e` ink, anchored by `#26251e` primary actions. Controls use `pill` geometry (`9999px`) with `CursorGothic` typography.

- **Theme Polarity:** Light-first
- **Primary Brand Accent:** `#26251e`
- **Surface & Ink:** `#f7f7f4` / `#26251e`
- **Component Character:** `pill` controls (`border-radius: 9999px`)
- **Font Pairing:** Display `CursorGothic`, Body `CursorGothic`, Mono `ui-monospace, SFMono-Regular, Menlo, monospace`

## Theme & Color Tokens

- **Theme Mode:** Light-first (`light_first`)

| Role | Hex | CSS Variable | Tailwind v4 Token |
| --- | --- | --- | --- |
| Background | `#f7f7f4` | `--brand-bg` | `--color-brand-bg` |
| Text | `#26251e` | `--brand-text` | `--color-brand-text` |
| Button Background | `#26251e` | `--brand-button-bg` | `--color-brand-button-bg` |
| Button Text | `#f7f7f4` | `--brand-button-text` | `--color-brand-button-text` |

```css
:root {
  --brand-bg: #f7f7f4;
  --brand-text: #26251e;
  --brand-button-bg: #26251e;
  --brand-button-text: #f7f7f4;
  --brand-radius: 9999px;
}

@theme {
  --color-brand-bg: #f7f7f4;
  --color-brand-text: #26251e;
  --color-brand-button-bg: #26251e;
  --color-brand-button-text: #f7f7f4;
  --radius-brand: 9999px;
}
```

- **Detected Palette:** `#f7f7f4` (background), `#26251e` (text)

## Typography & Components

- **CursorGothic** (`css`)
- **Heading / Display:** `CursorGothic`
- **Body:** `CursorGothic`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (`system fallback`)

| Level | Font | Size / Line Height | Weight | Tracking |
| --- | --- | --- | --- | --- |
| H1 | CursorGothic | 48px / 1.1 | 700 | -0.02em |
| H2 | CursorGothic | 36px / 1.15 | 600 | -0.02em |
| H3 | CursorGothic | 24px / 1.25 | 600 | -0.01em |
| H4 | CursorGothic | 20px / 1.3 | 600 | 0 |
| H5 | CursorGothic | 18px / 1.4 | 600 | 0 |
| H6 | CursorGothic | 14px / 1.4 | 600 | 0.02em |
| Body | CursorGothic | 16px / 1.6 | 400 | 0 |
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
  background-color: var(--brand-button-bg, #26251e);
  color: var(--brand-button-text, #f7f7f4);
  border-radius: var(--brand-radius, 9999px);
}
```
