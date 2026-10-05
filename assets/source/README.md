# Figure sources

The editable SVGs use Times New Roman for diagram labels. Published SVGs convert
the lettering to vector outlines, preserving its appearance on every device.
Titles, descriptions, and label text remain available as accessibility metadata.

To rebuild a figure, install Times New Roman, Fontconfig, and the Python packages
`fonttools`, `lxml`, and `playwright`, then install Playwright's Chromium browser.
From the repository root:

```sh
python scripts/render_figures.py assets/source/serve-evidence.svg assets/serve-evidence.svg
python scripts/render_figures.py assets/source/social-preview.svg assets/social-preview.svg --png assets/research-overview.png
```

The second command produces the 2400 × 1260 sharing image. Other figures use the
same source-to-export naming convention. The `--browser` option accepts an
existing Chromium executable; `--scale` sets the PNG export scale (default: 2).
