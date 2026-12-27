"""Keep the shipped icon, theme lockups and generated desktop artwork in sync, without image dependencies."""
from __future__ import annotations

import hashlib
import json
from pathlib import Path
import struct
import xml.etree.ElementTree as ET

from freehand import server

ROOT = Path(__file__).resolve().parents[1]
NS = "{http://www.w3.org/2000/svg}"
PALETTE = ("#FFC42E", "#FF8A2A", "#22C3F3", "#3A78FF", "#FF8A2A",
           "#FF4A4A", "#FF4D8D", "#7A4DFF", "#3A78FF")


def svg(name):
    return ET.parse(ROOT / name).getroot()


def colors(root):
    return tuple(g.find(NS + "stop").get("stop-color") for g in root.iter(NS + "radialGradient"))


def test_ultimateharness_brand_assets_have_the_product_name():
    for theme in ("light", "dark"):
        logo = svg(f"src/freehand/web/ultimate-logo-{theme}.svg")
        assert logo.get("aria-label") == "UltimateHarness"
        assert "".join(logo.itertext()).strip() == "UltimateHarness"
    icon = svg("src/freehand/web/ultimate-favicon.svg")
    assert icon.find(NS + "path").get("stroke") == "#eccd70"
    assert (ROOT / "src/freehand/web/ultimate.css").is_file()


def test_desktop_rasters_are_current_and_have_the_expected_canvas():
    manifest = json.loads((ROOT / "desktop/build/icons.json").read_text())
    outputs = {"desktop/build/icon.png", "desktop/build/icon-mac.png"}
    assert set(manifest["sha256"]) == outputs | {"src/freehand/web/favicon.svg"}
    assert manifest["size"] == 1024 and manifest["mac_tile"] == 824
    for name, digest in manifest["sha256"].items():
        data = (ROOT / name).read_bytes()
        assert hashlib.sha256(data).hexdigest() == digest, f"Regenerate desktop icons: {name} has changed"
        if name in outputs:
            assert data[:8] == b"\x89PNG\r\n\x1a\n"
            assert data[12:16] == b"IHDR"
            assert struct.unpack(">IIBB", data[16:26]) == (1024, 1024, 8, 6)


def test_desktop_packages_use_the_current_icons():
    build = json.loads((ROOT / "desktop/package.json").read_text())["build"]
    assert build["mac"]["icon"] == "build/icon-mac.png"
    assert build["linux"]["icon"] == "build/icon.png"
    assert {"build/icon.png", "build/icon-mac.png"} <= set(build["files"])


def test_web_serves_the_same_brand_assets_that_ship_on_disk():
    for name in ("ultimate-favicon.svg", "ultimate-logo-light.svg", "ultimate-logo-dark.svg", "ultimate.css"):
        data, content_type = server.STATIC["/" + name]
        assert content_type == ("text/css; charset=utf-8" if name.endswith(".css") else "image/svg+xml")
        assert data == (ROOT / "src/freehand/web" / name).read_bytes()


def test_readme_describes_the_complete_project_and_its_upstream_license():
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    assert readme.startswith("# UltimateHarness")
    assert "complete agent runtime" in readme
    assert "not a GitHub fork" in readme
    assert "MIT License" in readme
    assert "uv run ultimateharness web" in readme
    page = (ROOT / "src/freehand/web/index.html").read_text(encoding="utf-8")
    assert "<title>UltimateHarness</title>" in page
    assert 'href="/ultimate.css"' in page
