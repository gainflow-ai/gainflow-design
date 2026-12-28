---
version: alpha
name: "Cursor"
description: "Colors, fonts and button shape read from the public cursor.com homepage on 2026-12-28."
omitted:
  - section: spacing
    reason: "Not read from the site"
colors:
  primary: "#26251e"
  on-primary: "#f7f7f4"
  background: "#f7f7f4"
  text: "#26251e"
typography:
  heading:
    fontFamily: "CursorGothic"
  body:
    fontFamily: "CursorGothic"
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

# Cursor design system

Source: [cursor.com](https://cursor.com/) · 2026-12-28 · Extracted by Gainflow

## Overview

- **Theme:** Light first (`light_first`)
- **Surface and ink:** `#f7f7f4` page, `#26251e` text
- **Primary color:** `#26251e`, for the main actions
- **Buttons:** `pill`, `9999px` corners
- **Fonts:** headings `CursorGothic`, body `CursorGothic`

## Colors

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

- **Detected palette:** `#f7f7f4` (background), `#26251e` (text)

## Typography

- **CursorGothic** (`css`)
- **Heading:** `CursorGothic`
- **Body:** `CursorGothic`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (system fallback)

Sizes, weights and line heights were not read from the site.

## Shapes

- **Buttons:** `pill` (border-radius: `9999px`)
- Other corners were not read from the site.

## Components

```css
.btn-primary {
  background-color: var(--brand-button-bg, #26251e);
  color: var(--brand-button-text, #f7f7f4);
  border-radius: var(--brand-radius, 9999px);
}
```

## Do's and Don'ts

- Do use `#26251e` for the main action on a screen.
- Do design the light theme first.
- Do set text in `CursorGothic`, and check its license before you ship it.
- Do pick one type and spacing scale and keep it on every screen: this file has none from the site.
- Don't add colors that are not in this file.

## Using this file

- **Claude Code:** save it as `DESIGN.md` in the repo root and import it from `CLAUDE.md`.
- **Cursor:** save it in the repo root and point to it from a rule in `.cursor/rules`.
- **Other agents:** paste the `:root` or `@theme` block into your global CSS, then ask for a screen that follows DESIGN.md.
