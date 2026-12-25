# Jinze Gao · Research website

[**Visit the site**](https://jasongao1010.github.io/) · [**GitHub profile**](https://github.com/JasonGao1010)

I work on 3D perception for autonomous driving and robotics at Huazhong University of Science and Technology. The site brings together my research on unknown obstacles, camera–LiDAR robustness and sensor calibration.

### Research notes

- [What makes a familiar LiDAR return surprising?](https://github.com/JasonGao1010/JasonGao1010/blob/main/SERVE.md) A normal-reference memory, a neighborhood swap experiment and two cases in which the detector readouts disagree.
- [When more overlap catches fewer failures](https://github.com/JasonGao1010/Stress-Transfer/blob/main/results.md#when-more-overlap-catches-fewer-failures). Reproduce a ranking reversal with two lists of ten driving scenes and a few lines of Python.
- [From vehicle calibration to BEV lane detection](https://jasongao1010.github.io/#calibration). Why minimizing reprojection error and deciding when to update an online detector call for different tests.

### Project code

- [SERVE](https://github.com/JasonGao1010/SERVE) · LiDAR anomaly segmentation with neighborhood verification.
- [Calib-Trigger](https://github.com/JasonGao1010/Calib-Trigger) and [Calib-Guard](https://github.com/JasonGao1010/Calib-Guard) · Separate decisions about when to run and accept camera–LiDAR calibration on nuScenes.
- [Drone-Track](https://github.com/JasonGao1010/Drone-Track) · Tiled drone detection and frame-level replay.
- [RHX-Control](https://github.com/JasonGao1010/RHX-Control) · Waveform processing and software simulation.

### Run locally

```sh
python -m http.server 8000
```

Visit [localhost:8000](http://localhost:8000). GitHub Pages serves the same files from the root of `main`.

- [Home](index.html) and [styles](styles.css) present the manuscripts, methods, projects and academic background.
- [Stress-Transfer](https://jasongao1010.github.io/transfer/) pairs a draggable calibration comparison with 216 cross-detector trials. [Source](transfer/) · [Development data](https://github.com/JasonGao1010/Stress-Transfer/tree/main/data)

### Rebuild the explorer

Use Python 3.10+ and a sibling [Stress-Transfer checkout](https://github.com/JasonGao1010/Stress-Transfer/tree/058f72157e4c138d7ac345acd2a8d24eb7b75472). The optional `--frames` flag uses Poppler to render the original camera pairs at 400 dpi.

```sh
python transfer/extract.py ../Stress-Transfer/results/development.json --frames
```

The [extractor](transfer/extract.py) reads transfer outcomes from `results/development.json` and full-scene counts from `data/mechanism.json`. Each camera pair shows one keyframe. The table next to it covers all keyframes in that scene.

### Figure credits

The SERVE panels come from Figures 1, 2 and 4 of Gao and Ma, *Semantic Evidence from Return Verification for LiDAR Segmentation*, using Spotting the Unexpected data (Nekrasov et al., 2025). Figure 2 uses tensor and vector symbols adapted from [ML Visuals](https://github.com/dair-ai/ml-visuals) (Saravia, 2021). The [paired camera views](https://github.com/JasonGao1010/Stress-Transfer/blob/main/assets/qualitative.pdf) show nuScenes scenes 0332, 0915 and 0039 (Caesar et al., CVPR 2020). Sensor data and images retain the respective dataset terms.
