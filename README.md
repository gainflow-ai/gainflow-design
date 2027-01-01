<p align="center">
  <a href="https://gainflow.ai"><img src="https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/assets/gainflow.png" width="72" height="72" alt="Gainflow"></a>
</p>

<h1 align="center">Gainflow Design</h1>

<p align="center">Turn a website into a <strong>DESIGN.md</strong> your coding agent can use.</p>

<p align="center">
  <a href="https://docs.gainflow.ai/sdks/design-cli">Documentation</a> ·
  <a href="https://github.com/gainflow-ai/gainflow-design/blob/main/examples/gainflow/DESIGN.md">Example output</a> ·
  <a href="https://github.com/gainflow-ai/gainflow-design/blob/main/gallery/README.md">Free gallery</a> ·
  <a href="https://www.npmjs.com/package/gainflow-design">npm</a> ·
  <a href="https://github.com/gainflow-ai/gainflow-design">GitHub</a>
</p>

## Try it in one command

```sh
npx gainflow-design --demo
```

This prints a bundled excerpt from [gainflow.ai](https://gainflow.ai). It runs offline after installation, needs no API key and writes no files. Requires Node.js 20 or later. Zero runtime dependencies.

```css
:root {
  --brand-bg: #f5f2eb;
  --brand-text: #1a1916;
  --brand-button-bg: #1a1916;
  --brand-button-text: #ffffff;
  --brand-radius: 9999px;
}
```

The [sample design file](https://github.com/gainflow-ai/gainflow-design/blob/main/examples/gainflow/DESIGN.md) follows [Google's open DESIGN.md format](https://github.com/google-labs-code/design.md): design tokens as YAML at the top, then sections for colors, typography, shapes and components. It includes the same colors as Tailwind v4 tokens. Values the lookup did not read from the site, such as type sizes and spacing, are named as missing instead of guessed.

## See the difference

[![Two pricing cards from the same Claude Code prompt. The Linear file changes a green button with rounded corners to a light pill on a dark card.](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/assets/claude-code.png)](https://github.com/gainflow-ai/gainflow-design/blob/main/examples/claude-code/README.md)

[Watch the 13 second comparison](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/assets/claude-code.mp4) · [Prompt and original HTML](https://github.com/gainflow-ai/gainflow-design/blob/main/examples/claude-code/README.md)

[Pick a free DESIGN.md](https://github.com/gainflow-ai/gainflow-design/blob/main/gallery/README.md) for Linear, Stripe, GitHub, Figma, Vercel, Cursor, Notion or Slack. [Download all eight](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/gallery/design-files.zip) without an account or API key.

## Use your own domain

[Create a Gainflow key](https://app.gainflow.ai/api-keys) and set `GAINFLOW_API_KEY` in your environment. A successful brand lookup costs [10 credits](https://docs.gainflow.ai/features/brands).

```sh
npx gainflow-design gainflow.ai -o brand/ --logo
```

```text
brand/
  DESIGN.md   Color and font tokens, CSS variables and the button shape
  logo.svg    Brand logo, requested with --logo
```

Replace `gainflow.ai` with your domain or URL. A URL selects the site's hostname. The CLI ignores the path and query string. Existing files at the output paths are replaced.

Review the extracted values, then give your coding agent a task it can verify.

> Read brand/DESIGN.md. Update the pricing cards using the existing CSS variables. Match the fonts, button colors and button radius. Keep the copy and layout intact. List any tokens you couldn't match.

## Common workflows

```sh
# Inspect a live result without writing files
npx gainflow-design gainflow.ai --stdout

# Write a design reference and place the logo in a separate directory
npx gainflow-design gainflow.ai -o docs/ --logo-out public/brand.svg

# Include business classifications in the same lookup
npx gainflow-design gainflow.ai --kyb
```

| Option                | Behavior                                                                                            |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| `--demo`              | Print the bundled example. Use this flag on its own.                                                |
| `-o, --output <path>` | Write to a file, an existing directory or a new directory ending in `/`. Defaults to `./DESIGN.md`. |
| `--stdout`            | Print Markdown. Logo status messages go to stderr.                                                  |
| `--logo`              | Save `logo.svg` next to the design file.                                                            |
| `--logo-out <path>`   | Choose the logo location. Implies `--logo`.                                                         |
| `--kyb`               | Include business classifications such as MCC and NAICS when available.                              |
| `-h, --help`          | List all flags, including endpoint overrides.                                                       |
| `-v, --version`       | Print the installed version.                                                                        |

## Use it from TypeScript

```sh
npm install gainflow-design
```

```ts
import { DEFAULT_BASE_URL, fetchDesignMd } from "gainflow-design"

const apiKey = process.env.GAINFLOW_API_KEY
if (!apiKey) throw new Error("Set GAINFLOW_API_KEY")

const result = await fetchDesignMd({
  domain: "gainflow.ai",
  apiKey,
  includeKyb: false,
  baseUrl: DEFAULT_BASE_URL,
})

if (!result.ok) throw new Error(result.error.message)
process.stdout.write(result.value.markdown)
```

## Before you ship

- Review extracted values against the source. Fonts, logos and other brand assets may require permission to use.
- Treat generated Markdown and SVG as external content. Inspect them before giving them to an agent or embedding an SVG.
- Live output can include your publishable logo token. Keep your secret API key in the environment. Check the [logo attribution rules](https://docs.gainflow.ai/features/logo-attribution) before publishing.
- The CLI exits with `0` on success, `1` on request or file errors and `2` on invalid arguments or a missing key. For API failures, check stderr for the error code.

## Contributing

See the [contribution guide](https://github.com/gainflow-ai/gainflow-design/blob/main/CONTRIBUTING.md) to run tests or report a reproducible extraction problem. If the CLI helped you ship a better interface, [star the project](https://github.com/gainflow-ai/gainflow-design) so others can find it.

[MIT](https://github.com/gainflow-ai/gainflow-design/blob/main/LICENSE) · [Gainflow](https://gainflow.ai)
