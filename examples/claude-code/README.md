# The same pricing card in two Claude Code sessions

[![White card with a green action beside a dark card with a light pill button](../../assets/claude-code.png)](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/assets/claude-code.mp4)

**[Watch the comparison (MP4, 13 seconds)](https://raw.githubusercontent.com/gainflow-ai/gainflow-design/main/assets/claude-code.mp4)** · [Get the Linear file](../../gallery/linear/DESIGN.md) · [Browse all eight](https://github.com/gainflow-ai/gainflow-design/blob/main/gallery/README.md)

We gave Claude Code the [same prompt](prompt.txt) in two clean folders. One had no design file. The other contained only the Linear file from the gallery, named `DESIGN.md`. The prompt names no brand. It asks Claude to read a local file if one exists and choose its own styles otherwise.

## What changed

- [Without DESIGN.md](without.html) Claude chose a green button (`#176B4D`) with a `12px` radius and a white card with `22px` corners.
- [With DESIGN.md](with.html) Claude used the file’s light button (`#E5E5E6`) with a `9999px` radius on a card in the file’s dark background (`#08090B`). The file has no card radius, so Claude chose the `20px` corners itself.

Both cards use Inter.

## Repeat the experiment

1. Start two empty directories. Put [this exact file](../../gallery/linear/DESIGN.md) in the second directory only.
2. Start a fresh Claude Code session in each directory with the same model and read access only. Paste the [prompt](prompt.txt) into each session. Save the returned HTML separately.
3. Render each at 340 × 392 CSS pixels with Inter available locally. Inspect the button in your browser and compare its computed styles with the file.

We used Claude Code 2.1.351 with `claude-sonnet-5-6` and only the Read tool on 28 December 2026. We kept the first complete result for each folder and rendered the HTML in Chromium with the same local Inter font. The text, price and layout constraints came from the prompt. The 3D turn in Blender uses those two renders as textures.

This is one run per condition. Results can vary. The gallery file is reviewed and leaves out the logo and company details, so a fresh live export may differ.
