# Jinze Gao · Research website

[**Visit the site**](https://jasongao1010.github.io/) · [**Try the interactive study**](https://jasongao1010.github.io/transfer/) · [**GitHub profile**](https://github.com/JasonGao1010)

[![Jinze Gao — 3D perception and multimodal learning. Illustration of a car in a point cloud.](assets/social.jpg)](https://jasongao1010.github.io/)

I work on 3D perception for autonomous driving and robotics at Huazhong University of Science and Technology. The site brings together my research on unknown obstacles, camera–LiDAR robustness and sensor calibration.

### Explore a result

Which driving scenes should you replay after a model update? In the [interactive study](https://jasongao1010.github.io/transfer/), choose a detector pair, calibration shift and testing budget. Compare the failures caught by the reused scenes with the best possible selection for the new detector.

The explorer uses 216 measured comparisons from the [public development results](https://github.com/JasonGao1010/stress-set-transfer/blob/main/results/development.json). The source repository includes the [method](https://github.com/JasonGao1010/stress-set-transfer/blob/main/METHOD.md) and [reproduction guide](https://github.com/JasonGao1010/stress-set-transfer/blob/main/REPRODUCE.md).

### Run locally

```sh
python -m http.server 8000
```

Visit [localhost:8000](http://localhost:8000). GitHub Pages serves the same files from the root of `main`.

- [Home](index.html) and [styles](styles.css) include the STU hidden-test comparison and the four-camera vehicle calibration results.
- [Explorer](transfer/index.html) uses [local data](transfer/data.js) and [vanilla JavaScript](transfer/explorer.js). Run `python transfer/extract.py ../stress-set-transfer/results/development.json` to regenerate the data from a sibling checkout.
- [Street illustration](assets/source/street.html) draws a synthetic point cloud in Canvas. Open with `?street`, `?social` or `?banner` for the three compositions.
