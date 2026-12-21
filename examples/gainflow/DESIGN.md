# Gainflow · DESIGN.md

- **Domain:** gainflow.ai
- **URL:** https://gainflow.ai/
- **Tagline:** Any web page, as data for your AI agent.
- **Summary:** One API key for web scraping, web search, brand and KYB lookups and page monitors, plus an MCP server for Claude and ChatGPT. Start with 1,000 free credits.

## Visual Overview

Light-first interface pairing `#f5f2eb` surfaces with `#000000` ink, anchored by `#1a1916` primary actions. Controls use `pill` geometry (`9999px`) with `sentient` typography.

- **Theme Polarity:** Light-first
- **Primary Brand Accent:** `#1a1916`
- **Surface & Ink:** `#f5f2eb` / `#000000`
- **Component Character:** `pill` controls (`border-radius: 9999px`)
- **Font Pairing:** Display `sentient`, Body `sentient`, Mono `Geist Mono`

## Theme & Color Tokens

- **Theme Mode:** Light-first (`light_first`)

| Role              | Hex       | CSS Variable          | Tailwind v4 Token           |
| ----------------- | --------- | --------------------- | --------------------------- |
| Background        | `#f5f2eb` | `--brand-bg`          | `--color-brand-bg`          |
| Text              | `#000000` | `--brand-text`        | `--color-brand-text`        |
| Button Background | `#1a1916` | `--brand-button-bg`   | `--color-brand-button-bg`   |
| Button Text       | `#ffffff` | `--brand-button-text` | `--color-brand-button-text` |

```css
:root {
  --brand-bg: #f5f2eb;
  --brand-text: #000000;
  --brand-button-bg: #1a1916;
  --brand-button-text: #ffffff;
  --brand-radius: 9999px;
}

@theme {
  --color-brand-bg: #f5f2eb;
  --color-brand-text: #000000;
  --color-brand-button-bg: #1a1916;
  --color-brand-button-text: #ffffff;
  --radius-brand: 9999px;
}
```

- **Detected Palette:** `#f5f2eb` (background), `#1a1916` (detected), `#000000` (text)

## Typography & Components

- **sentient** (`css`)
- **Geist Mono** (`css`)
- **Heading / Display:** `sentient`
- **Body:** `sentient`
- **Monospace:** `Geist Mono`

| Level | Font       | Size / Line Height | Weight | Tracking |
| ----- | ---------- | ------------------ | ------ | -------- |
| H1    | sentient   | 48px / 1.1         | 700    | -0.02em  |
| H2    | sentient   | 36px / 1.15        | 600    | -0.02em  |
| H3    | sentient   | 24px / 1.25        | 600    | -0.01em  |
| H4    | sentient   | 20px / 1.3         | 600    | 0        |
| H5    | sentient   | 18px / 1.4         | 600    | 0        |
| H6    | sentient   | 14px / 1.4         | 600    | 0.02em   |
| Body  | sentient   | 16px / 1.6         | 400    | 0        |
| Mono  | Geist Mono | 14px / 1.5         | 400    | 0        |

## Radii & Button Shapes

- **Button Shape:** `pill` (border-radius: `9999px`)

| Component      | Border Radius |
| -------------- | ------------- |
| Primary Button | `9999px`      |
| Input          | `12px`        |
| Card           | `16px`        |
| Badge          | `9999px`      |

```css
.btn-primary {
  background-color: var(--brand-button-bg, #1a1916);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 9999px);
}
```
