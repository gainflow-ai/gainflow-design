---
version: alpha
name: "Gainflow"
description: "One API key for web scraping, web search, brand and KYB lookups and page monitors, plus an MCP server for Claude and ChatGPT. Start with 1,000 free credits."
omitted:
  - section: spacing
    reason: "Not read from the site"
colors:
  primary: "#1a1916"
  on-primary: "#ffffff"
  background: "#f5f2eb"
  text: "#1a1916"
typography:
  heading:
    fontFamily: "sentient"
  body:
    fontFamily: "switzer"
  mono:
    fontFamily: "Geist Mono Core"
rounded:
  control: 9999px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
---

# Gainflow design system

- **Domain:** gainflow.ai
- **URL:** https://gainflow.ai/
- **Tagline:** Any web page, as data for your AI agent.
- **Summary:** One API key for web scraping, web search, brand and KYB lookups and page monitors, plus an MCP server for Claude and ChatGPT. Start with 1,000 free credits.

## Overview

- **Theme:** Light first (`light_first`)
- **Surface and ink:** `#f5f2eb` page, `#1a1916` text
- **Primary color:** `#1a1916`, for the main actions
- **Buttons:** `pill`, `9999px` corners
- **Fonts:** headings `sentient`, body `switzer`

## Colors

| Role              | Hex       | CSS Variable          | Tailwind v4 Token           |
| ----------------- | --------- | --------------------- | --------------------------- |
| Background        | `#f5f2eb` | `--brand-bg`          | `--color-brand-bg`          |
| Text              | `#1a1916` | `--brand-text`        | `--color-brand-text`        |
| Button Background | `#1a1916` | `--brand-button-bg`   | `--color-brand-button-bg`   |
| Button Text       | `#ffffff` | `--brand-button-text` | `--color-brand-button-text` |

```css
:root {
  --brand-bg: #f5f2eb;
  --brand-text: #1a1916;
  --brand-button-bg: #1a1916;
  --brand-button-text: #ffffff;
  --brand-radius: 9999px;
}

@theme {
  --color-brand-bg: #f5f2eb;
  --color-brand-text: #1a1916;
  --color-brand-button-bg: #1a1916;
  --color-brand-button-text: #ffffff;
  --radius-brand: 9999px;
}
```

- **Detected palette:** `#f5f2eb` (background), `#1a1916` (text)

## Typography

- **sentient** (`css`)
- **switzer** (`css`)
- **Geist Mono Core** (`css`)
- **Gainflow Wordmark** (`css`)
- **Heading:** `sentient`
- **Body:** `switzer`
- **Monospace:** `Geist Mono Core`

Sizes, weights and line heights were not read from the site.

## Shapes

- **Buttons:** `pill` (border-radius: `9999px`)
- Other corners were not read from the site.

## Components

```css
.btn-primary {
  background-color: var(--brand-button-bg, #1a1916);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 9999px);
}
```

## Do's and Don'ts

- Do use `#1a1916` for the main action on a screen.
- Do design the light theme first.
- Do set text in `switzer`, and check its license before you ship it.
- Do pick one type and spacing scale and keep it on every screen: this file has none from the site.
- Don't add colors that are not in this file.

## Using this file

- **Claude Code:** save it as `DESIGN.md` in the repo root and import it from `CLAUDE.md`.
- **Cursor:** save it in the repo root and point to it from a rule in `.cursor/rules`.
- **Other agents:** paste the `:root` or `@theme` block into your global CSS, then ask for a screen that follows DESIGN.md.
