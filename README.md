# Jinze Gao

Personal research website covering 3D perception, multimodal learning, and spatiotemporal scene understanding.

**Website:** [jasongao1010.github.io](https://jasongao1010.github.io/)

## Local preview

The website uses semantic HTML, CSS, and local figures. It has no build step or external runtime dependencies.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Files

- `index.html` — research descriptions, background, and contact information.
- `styles.css` — responsive layout, typography, and print styles.
- `assets/` — method illustrations, experimental figures, and the site icon.

## Figures

The scene overview is a conceptual illustration. The SERVE diagram summarizes the relationship between feature support and range evidence. The stress-set transfer diagram follows source-selected scenes into the target evaluation and distinguishes overlap, target-loss coverage, and same-budget efficiency. The calibration chart reports median reprojection error on a four-camera synthetic benchmark with 3% corrupted correspondences.

Research descriptions and figure captions identify the corresponding experimental setting. Figures can be opened at their original resolution from the website.

## Deployment

Serve the repository root using GitHub Pages. All website resources are stored locally and use relative paths. The canonical URL and social preview in `index.html` point to `https://jasongao1010.github.io/`.
