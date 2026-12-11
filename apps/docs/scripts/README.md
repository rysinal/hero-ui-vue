# Documentation checks

```sh
pnpm docs:dev
pnpm docs:build
pnpm --filter @rysinal/heroui-vue-docs audit:demos --built
```

The audit checks every Markdown demo reference and compares it against the English and Chinese generated HTML when `--built` is supplied. `PREVIOUS_DOCS_BUILD` can point at an older English output directory to compare section anchors. This does not execute a browser or check layout.

Use the Codex built-in browser for runtime checks. For a pure-icon button, compare the SVG's center to the button's center in both axes, then test the actual hover and focus behavior. For a scrollbar, make the region overflow, inspect both ends of the track, and drag the thumb to verify the content moves. Repeat at desktop and narrow widths when the layout can change.
