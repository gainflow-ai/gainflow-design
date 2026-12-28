---
version: alpha
name: "GitHub"
description: "Colors, fonts and button shape read from the public github.com homepage on 2026-12-28."
omitted:
  - section: spacing
    reason: "Not read from the site"
colors:
  primary: "#08872b"
  on-primary: "#ffffff"
  background: "#ffffff"
  text: "#1f2328"
typography:
  heading:
    fontFamily: "Mona Sans"
  body:
    fontFamily: "Mona Sans"
rounded:
  control: 6px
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

# GitHub design system

Source: [github.com](https://github.com/) · 2026-12-28 · Extracted by Gainflow

## Overview

- **Theme:** Light first (`light_first`)
- **Surface and ink:** `#ffffff` page, `#1f2328` text
- **Primary color:** `#08872b`, for the main actions
- **Buttons:** `rounded`, `6px` corners
- **Fonts:** headings `Mona Sans`, body `Mona Sans`

## Colors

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

- **Detected palette:** `#08872b` (primary), `#ffffff` (background), `#1f2328` (text)

## Typography

- **Mona Sans** (`css`)
- **Heading:** `Mona Sans`
- **Body:** `Mona Sans`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (system fallback)

Sizes, weights and line heights were not read from the site.

## Shapes

- **Buttons:** `rounded` (border-radius: `6px`)
- Other corners were not read from the site.

## Components

```css
.btn-primary {
  background-color: var(--brand-button-bg, #08872b);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 6px);
}
```

## Do's and Don'ts

- Do use `#08872b` for the main action on a screen.
- Do design the light theme first.
- Do set text in `Mona Sans`, and check its license before you ship it.
- Do pick one type and spacing scale and keep it on every screen: this file has none from the site.
- Don't add colors that are not in this file.

## Using this file

- **Claude Code:** save it as `DESIGN.md` in the repo root and import it from `CLAUDE.md`.
- **Cursor:** save it in the repo root and point to it from a rule in `.cursor/rules`.
- **Other agents:** paste the `:root` or `@theme` block into your global CSS, then ask for a screen that follows DESIGN.md.
