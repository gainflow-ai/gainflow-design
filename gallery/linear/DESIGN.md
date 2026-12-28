---
version: alpha
name: "Linear"
description: "Colors, fonts and button shape read from the public linear.app homepage on 2026-12-28."
omitted:
  - section: spacing
    reason: "Not read from the site"
colors:
  primary: "#e5e5e6"
  on-primary: "#08090a"
  background: "#08090b"
  text: "#f7f8f8"
typography:
  heading:
    fontFamily: "Inter"
  body:
    fontFamily: "Inter"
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

# Linear design system

Source: [linear.app](https://linear.app/) · 2026-12-28 · Extracted by Gainflow

## Overview

- **Theme:** Dark first (`dark_first`)
- **Surface and ink:** `#08090b` page, `#f7f8f8` text
- **Primary color:** `#e5e5e6`, for the main actions
- **Buttons:** `pill`, `9999px` corners
- **Fonts:** headings `Inter`, body `Inter`

## Colors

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

- **Detected palette:** `#08090b` (background), `#e5e5e6` (detected), `#f7f8f8` (text)

## Typography

- **Inter** (`css`)
- **Heading:** `Inter`
- **Body:** `Inter`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (system fallback)

Sizes, weights and line heights were not read from the site.

## Shapes

- **Buttons:** `pill` (border-radius: `9999px`)
- Other corners were not read from the site.

## Components

```css
.btn-primary {
  background-color: var(--brand-button-bg, #e5e5e6);
  color: var(--brand-button-text, #08090a);
  border-radius: var(--brand-radius, 9999px);
}
```

## Do's and Don'ts

- Do use `#e5e5e6` for the main action on a screen.
- Do design the dark theme first.
- Do set text in `Inter`, and check its license before you ship it.
- Do pick one type and spacing scale and keep it on every screen: this file has none from the site.
- Don't add colors that are not in this file.

## Using this file

- **Claude Code:** save it as `DESIGN.md` in the repo root and import it from `CLAUDE.md`.
- **Cursor:** save it in the repo root and point to it from a rule in `.cursor/rules`.
- **Other agents:** paste the `:root` or `@theme` block into your global CSS, then ask for a screen that follows DESIGN.md.
