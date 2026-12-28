---
version: alpha
name: "Stripe"
description: "Colors, fonts and button shape read from the public stripe.com homepage on 2026-12-28."
omitted:
  - section: spacing
    reason: "Not read from the site"
colors:
  primary: "#533afd"
  on-primary: "#ffffff"
  accent: "#061b31"
  background: "#ffffff"
  text: "#000000"
typography:
  heading:
    fontFamily: "sohne"
  body:
    fontFamily: "sohne"
  mono:
    fontFamily: "SourceCodePro"
rounded:
  control: 4px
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

# Stripe design system

Source: [stripe.com](https://stripe.com/) · 2026-12-28 · Extracted by Gainflow

## Overview

- **Theme:** Light first (`light_first`)
- **Surface and ink:** `#ffffff` page, `#000000` text
- **Primary color:** `#533afd`, for the main actions
- **Buttons:** `rounded`, `4px` corners
- **Fonts:** headings `sohne`, body `sohne`

## Colors

| Role | Hex | CSS Variable | Tailwind v4 Token |
| --- | --- | --- | --- |
| Background | `#ffffff` | `--brand-bg` | `--color-brand-bg` |
| Text | `#000000` | `--brand-text` | `--color-brand-text` |
| Primary | `#533afd` | `--brand-primary` | `--color-brand-primary` |
| Accent | `#061b31` | `--brand-accent` | `--color-brand-accent` |
| Button Background | `#533afd` | `--brand-button-bg` | `--color-brand-button-bg` |
| Button Text | `#ffffff` | `--brand-button-text` | `--color-brand-button-text` |

```css
:root {
  --brand-bg: #ffffff;
  --brand-text: #000000;
  --brand-primary: #533afd;
  --brand-accent: #061b31;
  --brand-button-bg: #533afd;
  --brand-button-text: #ffffff;
  --brand-radius: 4px;
}

@theme {
  --color-brand-bg: #ffffff;
  --color-brand-text: #000000;
  --color-brand-primary: #533afd;
  --color-brand-accent: #061b31;
  --color-brand-button-bg: #533afd;
  --color-brand-button-text: #ffffff;
  --radius-brand: 4px;
}
```

- **Detected palette:** `#533afd` (primary), `#061b31` (accent), `#ffffff` (background), `#000000` (text)

## Typography

- **sohne** (`css`)
- **SourceCodePro** (`css`)
- **Heading:** `sohne`
- **Body:** `sohne`
- **Monospace:** `SourceCodePro`

Sizes, weights and line heights were not read from the site.

## Shapes

- **Buttons:** `rounded` (border-radius: `4px`)
- Other corners were not read from the site.

## Components

```css
.btn-primary {
  background-color: var(--brand-button-bg, #533afd);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 4px);
}
```

## Do's and Don'ts

- Do use `#533afd` for the main action on a screen.
- Do design the light theme first.
- Do set text in `sohne`, and check its license before you ship it.
- Do pick one type and spacing scale and keep it on every screen: this file has none from the site.
- Don't add colors that are not in this file.

## Using this file

- **Claude Code:** save it as `DESIGN.md` in the repo root and import it from `CLAUDE.md`.
- **Cursor:** save it in the repo root and point to it from a rule in `.cursor/rules`.
- **Other agents:** paste the `:root` or `@theme` block into your global CSS, then ask for a screen that follows DESIGN.md.
