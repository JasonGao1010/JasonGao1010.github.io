# Jinze Gao · Research website

[**Visit the site**](https://jasongao1010.github.io/) · [**GitHub profile**](https://github.com/JasonGao1010)

[![Jinze Gao — 3D perception and multimodal learning. Illustration of a car in a point cloud.](assets/social.jpg)](https://jasongao1010.github.io/)

I work on 3D perception for autonomous driving and robotics at Huazhong University of Science and Technology. The site brings together my research on unknown obstacles, camera–LiDAR robustness and sensor calibration.


### Research notes

- [What makes a familiar LiDAR return surprising?](https://github.com/JasonGao1010/JasonGao1010/blob/main/SERVE.md) A normal-reference memory, a neighborhood swap experiment and two cases in which the detector readouts disagree.
- [When more overlap catches fewer failures](https://github.com/JasonGao1010/Stress-Transfer/blob/main/results.md#when-more-overlap-catches-fewer-failures). Reproduce a ranking reversal with two lists of ten driving scenes and a few lines of Python.
- [From vehicle calibration to BEV lane detection](https://jasongao1010.github.io/#calibration). Why minimizing reprojection error and deciding when to update an online detector call for different tests.

### Run locally

```sh
python -m http.server 8000
```

Visit [localhost:8000](http://localhost:8000). GitHub Pages serves the same files from the root of `main`.

- [Home](index.html) and [styles](styles.css) present the manuscripts, methods, projects and academic background.
- [Explorer](transfer/index.html) uses [local data](transfer/data.js) and [vanilla JavaScript](transfer/explorer.js) for the supplementary [interactive experiment](https://jasongao1010.github.io/transfer/). Run `python transfer/extract.py ../Stress-Transfer/results/development.json` to regenerate the data from a sibling checkout.
- [Street illustration](assets/source/street.html) draws a synthetic point cloud in Canvas. Open with `?street`, `?social` or `?banner` for the three compositions.

### Figure credits

The SERVE panels come from Figures 1 and 4 of Gao and Ma, *Semantic Evidence from Return Verification for LiDAR Segmentation*, using Spotting the Unexpected data (Nekrasov et al., 2025). The [paired camera views](https://github.com/JasonGao1010/Stress-Transfer/blob/main/assets/qualitative.pdf) show nuScenes scene 0332 (Caesar et al., CVPR 2020). Sensor data and images retain the respective dataset terms.
