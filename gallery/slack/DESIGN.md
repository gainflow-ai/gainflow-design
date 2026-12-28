---
version: alpha
name: "Slack"
description: "Colors, fonts and button shape read from the public slack.com homepage on 2026-12-28."
omitted:
  - section: spacing
    reason: "Not read from the site"
colors:
  primary: "#730394"
  on-primary: "#ffffff"
  background: "#ffffff"
  text: "#181818"
typography:
  heading:
    fontFamily: "Salesforce-Avant-Garde"
  body:
    fontFamily: "Salesforce-Sans"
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

# Slack design system

Source: [slack.com](https://slack.com/) · 2026-12-28 · Extracted by Gainflow

## Overview

- **Theme:** Light first (`light_first`)
- **Surface and ink:** `#ffffff` page, `#181818` text
- **Primary color:** `#730394`, for the main actions
- **Buttons:** `rounded`, `4px` corners
- **Fonts:** headings `Salesforce-Avant-Garde`, body `Salesforce-Sans`

## Colors

| Role | Hex | CSS Variable | Tailwind v4 Token |
| --- | --- | --- | --- |
| Background | `#ffffff` | `--brand-bg` | `--color-brand-bg` |
| Text | `#181818` | `--brand-text` | `--color-brand-text` |
| Primary | `#730394` | `--brand-primary` | `--color-brand-primary` |
| Button Background | `#730394` | `--brand-button-bg` | `--color-brand-button-bg` |
| Button Text | `#ffffff` | `--brand-button-text` | `--color-brand-button-text` |

```css
:root {
  --brand-bg: #ffffff;
  --brand-text: #181818;
  --brand-primary: #730394;
  --brand-button-bg: #730394;
  --brand-button-text: #ffffff;
  --brand-radius: 4px;
}

@theme {
  --color-brand-bg: #ffffff;
  --color-brand-text: #181818;
  --color-brand-primary: #730394;
  --color-brand-button-bg: #730394;
  --color-brand-button-text: #ffffff;
  --radius-brand: 4px;
}
```

- **Detected palette:** `#730394` (primary), `#ffffff` (background), `#181818` (text)

## Typography

- **Salesforce-Avant-Garde** (`css`)
- **Salesforce-Sans** (`css`)
- **Heading:** `Salesforce-Avant-Garde`
- **Body:** `Salesforce-Sans`
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, monospace` (system fallback)

Sizes, weights and line heights were not read from the site.

## Shapes

- **Buttons:** `rounded` (border-radius: `4px`)
- Other corners were not read from the site.

## Components

```css
.btn-primary {
  background-color: var(--brand-button-bg, #730394);
  color: var(--brand-button-text, #ffffff);
  border-radius: var(--brand-radius, 4px);
}
```

## Do's and Don'ts

- Do use `#730394` for the main action on a screen.
- Do design the light theme first.
- Do set text in `Salesforce-Sans`, and check its license before you ship it.
- Do pick one type and spacing scale and keep it on every screen: this file has none from the site.
- Don't add colors that are not in this file.

## Using this file

- **Claude Code:** save it as `DESIGN.md` in the repo root and import it from `CLAUDE.md`.
- **Cursor:** save it in the repo root and point to it from a rule in `.cursor/rules`.
- **Other agents:** paste the `:root` or `@theme` block into your global CSS, then ask for a screen that follows DESIGN.md.
