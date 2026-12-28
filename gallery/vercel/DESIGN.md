---
version: alpha
name: "Vercel"
description: "Colors, fonts and button shape read from the public vercel.com homepage on 2026-12-28."
omitted:
  - section: spacing
    reason: "Not read from the site"
colors:
  primary: "#171717"
  on-primary: "#ffffff"
  background: "#fafafa"
  text: "#171717"
typography:
  heading:
    fontFamily: "Geist Sans"
  body:
    fontFamily: "Geist Sans"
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

# Vercel design system

Source: [vercel.com](https://vercel.com/) · 2026-12-28 · Extracted by Gainflow

## Overview

- **Theme:** Light first (`light_first`)
- **Surface and ink:** `#fafafa` page, `#171717` text
- **Primary color:** `#171717`, for the main actions
- **Buttons:** `pill`, `9999px` corners
- **Fonts:** headings `Geist Sans`, body `Geist Sans`

## Colors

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

- **Detected palette:** `#fafafa` (background), `#171717` (text)

## Typography

- **Geist Sans** (`css`)
- **Heading:** `Geist Sans`
- **Body:** `Geist Sans`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (system fallback)

Sizes, weights and line heights were not read from the site.

## Shapes

- **Buttons:** `pill` (border-radius: `9999px`)
- Other corners were not read from the site.

## Components

```css
.btn-primary {
  background-color: var(--brand-button-bg, #171717);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 9999px);
}
```

## Do's and Don'ts

- Do use `#171717` for the main action on a screen.
- Do design the light theme first.
- Do set text in `Geist Sans`, and check its license before you ship it.
- Do pick one type and spacing scale and keep it on every screen: this file has none from the site.
- Don't add colors that are not in this file.

## Using this file

- **Claude Code:** save it as `DESIGN.md` in the repo root and import it from `CLAUDE.md`.
- **Cursor:** save it in the repo root and point to it from a rule in `.cursor/rules`.
- **Other agents:** paste the `:root` or `@theme` block into your global CSS, then ask for a screen that follows DESIGN.md.
