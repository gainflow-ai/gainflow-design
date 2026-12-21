# Free DESIGN.md gallery

Give your coding agent a starting point for colors, type and buttons. Each file works on its own. No account, API key or installation required.

**[Download all 8 files (ZIP)](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/gallery/design-files.zip)** · [See the Claude Code comparison](https://github.com/gainflow-ai/gainflow-design/blob/main/examples/claude-code/README.md)

![Eight example buttons rendered using the extracted colors and corner radii. Values and font names are listed below.](../assets/gallery.png)

- **[Linear](linear/DESIGN.md)** · [Raw file](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/gallery/linear/DESIGN.md)<br>
  Inter · `#E5E5E6` · Pill
- **[Stripe](stripe/DESIGN.md)** · [Raw file](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/gallery/stripe/DESIGN.md)<br>
  Söhne · `#533AFD` · 4px
- **[GitHub](github/DESIGN.md)** · [Raw file](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/gallery/github/DESIGN.md)<br>
  Mona Sans · `#08872B` · 6px
- **[Figma](figma/DESIGN.md)** · [Raw file](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/gallery/figma/DESIGN.md)<br>
  figmaSans · `#000000` · 8px
- **[Vercel](vercel/DESIGN.md)** · [Raw file](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/gallery/vercel/DESIGN.md)<br>
  Geist Sans · `#171717` · Pill
- **[Cursor](cursor/DESIGN.md)** · [Raw file](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/gallery/cursor/DESIGN.md)<br>
  CursorGothic · `#26251E` · Pill
- **[Notion](notion/DESIGN.md)** · [Raw file](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/gallery/notion/DESIGN.md)<br>
  Die Grotesk · `#000000` · Pill
- **[Slack](slack/DESIGN.md)** · [Raw file](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/gallery/slack/DESIGN.md)<br>
  Salesforce Sans · `#730394` · 4px

## Try one

1. Open a file above and review it. Use **Raw** to save it as `DESIGN.md` in a new project. Keep any existing design notes.
2. Ask your agent to read the file explicitly. For example, “Read DESIGN.md and build a pricing card using its color roles, typography and button shape.”
3. Compare the result against the reference. Check text contrast and keyboard focus before shipping.

[See the exact prompt, the two HTML files and the video](https://github.com/gainflow-ai/gainflow-design/blob/main/examples/claude-code/README.md). If a reference helped, [star Gainflow Design on GitHub](https://github.com/gainflow-ai/gainflow-design).

## What the files represent

We used [Gainflow Design](https://github.com/gainflow-ai/gainflow-design) to extract styles from public homepages on 21 December 2026. Each file links to its source. We kept the visual sections and omitted logos, account links and agent instructions. We also dropped unconfirmed secondary accents for Stripe and Slack.

We checked typefaces, colors and the shape of representative controls in a browser. The preview uses a common font for comparison. The type scale, spacing and non-button radii are starting points. Exact values can differ between sections, themes and visits.

- Linear uses a light sign-up button on a dark page. The file captures that action color. It does not specify a separate purple accent.
- GitHub and Vercel use different buttons in navigation and in the hero. The references follow the hero.
- Notion uses Die Grotesk in the hero and NotionInter elsewhere. This file targets the hero.
- Cursor uses a dark control on a warm canvas. The reference captures that combination. Secondary actions can be lighter.

These independent examples describe styling observed on the web. The brands have not endorsed them. They include no fonts, logos or licenses to third-party assets. Use a licensed font or a suitable fallback.

[Generate a file for another site](https://gainflow.ai/tools/design-md-generator) · [CLI guide](https://docs.gainflow.ai/sdks/design-cli)
