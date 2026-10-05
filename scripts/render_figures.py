"""Export editable SVG lettering as font-independent outlines and optional PNGs."""

import argparse
import math
from pathlib import Path
import subprocess

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from lxml import etree
from playwright.sync_api import sync_playwright


def render(source, destination, browser_path=None, png=None, scale=2):
    tree = etree.parse(str(source))
    texts = tree.xpath("//*[local-name()='text']")
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=browser_path, headless=True
        )
        page = browser.new_page(device_scale_factor=scale)
        page.goto(source.resolve().as_uri())
        page.evaluate("document.fonts.ready")
        cdp = page.context.new_cdp_session(page)
        cdp.send("DOM.enable")
        cdp.send("CSS.enable")
        document = cdp.send("DOM.getDocument")
        nodes = cdp.send("DOM.querySelectorAll", {
            "nodeId": document["root"]["nodeId"], "selector": "text"
        })["nodeIds"]
        fonts = []
        for node in nodes:
            used = cdp.send("CSS.getPlatformFontsForNode", {"nodeId": node})["fonts"]
            if {font["familyName"] for font in used} != {"Times New Roman"}:
                raise ValueError(f"Unexpected font substitution: {used}")
            fonts.append(used)
        measurements = page.locator("text").evaluate_all(r"""elements => elements.map(e => {
            const style = getComputedStyle(e);
            return {
                text: e.textContent.replace(/\s+/g, ' ').trim(),
                size: parseFloat(style.fontSize),
                weight: style.fontWeight,
                style: style.fontStyle,
                positions: Array.from({length: e.getNumberOfChars()}, (_, i) => ({
                    x: e.getStartPositionOfChar(i).x,
                    y: e.getStartPositionOfChar(i).y,
                    angle: e.getRotationOfChar(i)
                }))
            };
        })""")
        for text, measured in zip(texts, measurements, strict=True):
            font_style = "Bold" if int(measured["weight"]) >= 600 else "Regular"
            if measured["style"] == "italic":
                font_style = "Bold Italic" if font_style == "Bold" else "Italic"
            font_path = subprocess.check_output([
                "fc-match", "-f", "%{file}", f"Times New Roman:style={font_style}"
            ], text=True)
            font = TTFont(font_path)
            glyphs = font.getGlyphSet()
            cmap = font.getBestCmap()
            factor = measured["size"] / font["head"].unitsPerEm
            pen = SVGPathPen(glyphs, ntos=lambda n: f"{n:.4f}".rstrip("0").rstrip("."))
            for char, position in zip(measured["text"], measured["positions"], strict=True):
                angle = math.radians(position["angle"])
                cosine, sine = math.cos(angle), math.sin(angle)
                transform = (factor * cosine, factor * sine, factor * sine,
                             -factor * cosine, position["x"], position["y"])
                glyphs[cmap[ord(char)]].draw(TransformPen(pen, transform))
            path = etree.Element("{http://www.w3.org/2000/svg}path")
            excluded = {"x", "y", "dx", "dy", "rotate", "text-anchor", "letter-spacing"}
            for key, value in text.attrib.items():
                if key not in excluded and not key.startswith("font-"):
                    path.set(key, value)
            path.set("aria-label", measured["text"])
            path.set("d", pen.getCommands())
            path.tail = text.tail
            text.getparent().replace(text, path)
            font.close()
        destination.parent.mkdir(parents=True, exist_ok=True)
        tree.write(str(destination), encoding="utf-8", xml_declaration=False)
        if png:
            page.goto(destination.resolve().as_uri())
            svg = page.locator("svg")
            dimensions = svg.evaluate("e => ({width: e.viewBox.baseVal.width, height: e.viewBox.baseVal.height})")
            page.set_viewport_size({key: int(value) for key, value in dimensions.items()})
            svg.screenshot(path=str(png))
        browser.close()
    print(f"{destination.name}: {len(texts)} labels rendered in Times New Roman")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("destination", type=Path)
    parser.add_argument("--browser", help="Chromium executable; defaults to Playwright's installation")
    parser.add_argument("--png", type=Path)
    parser.add_argument("--scale", type=float, default=2)
    args = parser.parse_args()
    render(args.source, args.destination, args.browser, args.png, args.scale)
