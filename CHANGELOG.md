# Changelog

## 0.3.2

- Corrects the price of a brand lookup in the README and the agent guide: 5 credits. Version 0.3.1 said 10. Options, exports and output are unchanged.

## 0.3.1

- A brand lookup costs 10 credits since January 1, 2027. The README and the agent guide now say so. Options, exports and output are unchanged.

## 0.3.0

- The `--demo` example, the sample file and the eight gallery files now follow [Google's open DESIGN.md format](https://github.com/google-labs-code/design.md), the same layout a live lookup returns: YAML tokens at the top, then Overview, Colors, Typography, Shapes and Components. The CLI options and exports are unchanged.
- The files no longer include a type scale or radii for inputs, cards and badges. Those values were defaults, not read from the sites. Each file names what is missing.
- The Claude Code comparison was repeated with the new Linear file.

## 0.2.0

- Preview a real DESIGN.md excerpt with `npx gainflow-design --demo`. Once installed, the demo runs offline without a key.
- Download an SVG from the Gainflow Logo CDN using the publishable token in the design response. The secret API key stays with the API.
- Reject identical design and logo output paths before a lookup. Reject HTML returned in place of a design file or logo.
- Link the source, example, [documentation](https://docs.gainflow.ai/sdks/design-cli) and [npm package](https://www.npmjs.com/package/gainflow-design).
