---
version: alpha
name: "Figma"
description: "Colors, fonts and button shape read from the public figma.com homepage on 2026-12-28."
omitted:
  - section: spacing
    reason: "Not read from the site"
colors:
  primary: "#000000"
  on-primary: "#ffffff"
  background: "#ffffff"
  text: "#000000"
typography:
  heading:
    fontFamily: "Figma Sans"
  body:
    fontFamily: "Figma Sans"
rounded:
  control: 8px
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

# Figma design system

Source: [figma.com](https://figma.com/) · 2026-12-28 · Extracted by Gainflow

## Overview

- **Theme:** Light first (`light_first`)
- **Surface and ink:** `#ffffff` page, `#000000` text
- **Primary color:** `#000000`, for the main actions
- **Buttons:** `rounded`, `8px` corners
- **Fonts:** headings `Figma Sans`, body `Figma Sans`

## Colors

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

- **Detected palette:** `#ffffff` (background), `#000000` (text)

## Typography

- **Figma Sans** (`css`)
- **Heading:** `Figma Sans`
- **Body:** `Figma Sans`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (system fallback)

Sizes, weights and line heights were not read from the site.

## Shapes

- **Buttons:** `rounded` (border-radius: `8px`)
- Other corners were not read from the site.

## Components

```css
.btn-primary {
  background-color: var(--brand-button-bg, #000000);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 8px);
}
```

## Do's and Don'ts

- Do use `#000000` for the main action on a screen.
- Do design the light theme first.
- Do set text in `Figma Sans`, and check its license before you ship it.
- Do pick one type and spacing scale and keep it on every screen: this file has none from the site.
- Don't add colors that are not in this file.

## Using this file

- **Claude Code:** save it as `DESIGN.md` in the repo root and import it from `CLAUDE.md`.
- **Cursor:** save it in the repo root and point to it from a rule in `.cursor/rules`.
- **Other agents:** paste the `:root` or `@theme` block into your global CSS, then ask for a screen that follows DESIGN.md.
