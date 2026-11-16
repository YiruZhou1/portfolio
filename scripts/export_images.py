#!/usr/bin/env python3
"""
Copy portfolio images into the website folder, resized and renamed for the web.

Run it from anywhere:
    python3 portfolio-website/scripts/export_images.py

What it does:
  * Reads the folders listed in SOURCES below (mostly "CURRENT IMAGES").
  * Shrinks each image so its longest side is at most MAX_SIZE pixels.
  * Saves JPEGs as .jpg, and PNGs that have a transparency channel as .png.
  * Renames files to lowercase-with-hyphens (e.g. "SI-Email_mockup.png" -> "si-email-mockup.jpg").
  * Skips images that are already exported and unchanged, so re-running is fast.

Your original files are never modified. It uses only `sips`, which is built into macOS.
"""

import re
import struct
import subprocess
import sys
import tempfile
import zlib
from pathlib import Path

# ---------------------------------------------------------------------------
# Settings you might want to change
# ---------------------------------------------------------------------------

MAX_SIZE = 2400       # longest side in pixels; big enough for retina screens
JPEG_QUALITY = 82     # 0-100; 80-85 looks the same as the original at a fraction of the size

PORTFOLIO = Path(__file__).resolve().parents[2]          # .../Projects/Portfolio
SITE_IMAGES = PORTFOLIO / "portfolio-website" / "images"

# Where each source folder goes on the website.
# Left side: a folder in your Portfolio folder. Right side: where it lands under images/.
# To add a new project, add one line here (or just put it in CURRENT IMAGES; see DEFAULT below).
SOURCES = {
    "CURRENT IMAGES/Sierra - TJX":         "design/sierra-tjx",
    "CURRENT IMAGES/Bap Birthday":         "design/baps-birthday",
    "CURRENT IMAGES/Invisible String":     "design/invisible-string",
    "CURRENT IMAGES/Design Culture Now":   "design/design-culture-now",
    "CURRENT IMAGES/WikiBook":             "design/wikibook",
    "CURRENT IMAGES/JDZ":                  "design/jingdezhen",
    "CURRENT IMAGES/Illustrations":        "illustration",
    # Photos of you used on the splash / about section of the Figma design
    "Portfolio Branding":                  "home",
    # Uncomment when you're ready to fill the photography page:
    # "Photography/Headshot_Selects":      "photography/headshots",
    # "Photography/LUY_Grad":              "photography/graduation",
}

# Any other folder you drop into CURRENT IMAGES is exported to design/<folder-name>.
DEFAULT_PARENT = "CURRENT IMAGES"
DEFAULT_SECTION = "design"

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".tif", ".tiff", ".heic"}

# ---------------------------------------------------------------------------


def slugify(name: str) -> str:
    """'SI-Email_mockup (1)' -> 'si-email-mockup-1'"""
    name = name.lower().replace("&", "and")
    name = re.sub(r"[^a-z0-9]+", "-", name)
    return name.strip("-") or "image"


def sips_value(path: Path, prop: str) -> str:
    out = subprocess.run(["sips", "-g", prop, str(path)], capture_output=True, text=True).stdout
    return out.strip().splitlines()[-1].split(":", 1)[-1].strip()


def really_transparent(src: Path) -> bool:
    """True if a PNG has see-through pixels.

    Many PNGs exported from Photoshop/Figma carry a transparency channel that is
    completely solid. Those should become (much smaller) JPEGs. To check cheaply,
    shrink a copy to 96px and look at its alpha values.
    """
    if sips_value(src, "hasAlpha") != "yes":
        return False
    with tempfile.TemporaryDirectory() as tmp:
        small = Path(tmp) / "preview.png"
        subprocess.run(["sips", "-Z", "96", "-s", "format", "png", str(src), "--out", str(small)],
                       capture_output=True)
        try:
            return _see_through_share(small.read_bytes()) > 0.10  # >10% see-through = real cut-out
        except Exception:
            return True  # unsure: keep it as PNG to be safe


def _see_through_share(png: bytes) -> float:
    """Share of pixels that are noticeably see-through, in an 8-bit, non-interlaced RGBA/gray+alpha PNG."""
    pos, idat = 8, b""
    width = height = color_type = None
    while pos < len(png):
        length = struct.unpack(">I", png[pos:pos + 4])[0]
        kind, data = png[pos + 4:pos + 8], png[pos + 8:pos + 8 + length]
        if kind == b"IHDR":
            width, height, depth, color_type = struct.unpack(">IIBB", data[:10])
            if depth != 8 or color_type not in (4, 6) or data[12] != 0:
                raise ValueError("unsupported PNG layout")
        elif kind == b"IDAT":
            idat += data
        pos += 12 + length
    bpp = 4 if color_type == 6 else 2
    raw, stride = zlib.decompress(idat), width * bpp
    prev, see_through, i = bytearray(stride), 0, 0
    for _ in range(height):
        ftype, line = raw[i], bytearray(raw[i + 1:i + 1 + stride])
        i += 1 + stride
        for x in range(stride):  # undo PNG row filters
            a = line[x - bpp] if x >= bpp else 0
            b = prev[x]
            c = prev[x - bpp] if x >= bpp else 0
            if ftype == 1:
                line[x] = (line[x] + a) & 255
            elif ftype == 2:
                line[x] = (line[x] + b) & 255
            elif ftype == 3:
                line[x] = (line[x] + (a + b) // 2) & 255
            elif ftype == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                line[x] = (line[x] + (a if pa <= pb and pa <= pc else b if pb <= pc else c)) & 255
        see_through += sum(1 for v in line[bpp - 1::bpp] if v < 250)
        prev = line
    return see_through / (width * height)


def export(src: Path, dest_dir: Path) -> str:
    keep_png = src.suffix.lower() == ".png" and really_transparent(src)
    ext = ".png" if keep_png else ".jpg"
    dest = dest_dir / (slugify(src.stem) + ext)

    if dest.exists() and dest.stat().st_mtime >= src.stat().st_mtime:
        return "skipped"

    dest_dir.mkdir(parents=True, exist_ok=True)
    cmd = ["sips"]
    longest = max(int(sips_value(src, "pixelWidth")), int(sips_value(src, "pixelHeight")))
    if longest > MAX_SIZE:  # only shrink, never enlarge small images
        cmd += ["--resampleHeightWidthMax", str(MAX_SIZE)]
    if keep_png:
        cmd += ["-s", "format", "png"]
    else:
        cmd += ["-s", "format", "jpeg", "-s", "formatOptions", str(JPEG_QUALITY)]
    cmd += [str(src), "--out", str(dest)]
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"  ! could not convert {src.name}: {result.stderr.strip()}")
        return "failed"
    kb = dest.stat().st_size // 1024
    print(f"  {src.relative_to(PORTFOLIO)}  ->  images/{dest.relative_to(SITE_IMAGES)}  ({kb} KB)")
    return "exported"


def all_sources():
    mapping = dict(SOURCES)
    default_parent = PORTFOLIO / DEFAULT_PARENT
    if default_parent.is_dir():
        for folder in sorted(default_parent.iterdir()):
            key = f"{DEFAULT_PARENT}/{folder.name}"
            if folder.is_dir() and key not in mapping:
                mapping[key] = f"{DEFAULT_SECTION}/{slugify(folder.name)}"
                print(f"Note: '{key}' isn't listed in SOURCES, so it goes to images/{mapping[key]}")
    return mapping


def main():
    counts = {"exported": 0, "skipped": 0, "failed": 0}
    for source, target in all_sources().items():
        src_dir = PORTFOLIO / source
        if not src_dir.is_dir():
            print(f"Note: '{source}' doesn't exist yet, skipping")
            continue
        dest_dir = SITE_IMAGES / target
        dest_dir.mkdir(parents=True, exist_ok=True)
        files = sorted(
            p for p in src_dir.rglob("*")
            if p.is_file() and p.suffix.lower() in IMAGE_EXTENSIONS
        )
        for f in files:
            counts[export(f, dest_dir)] += 1

    make_resume_preview()
    write_image_list()
    print(f"\nDone: {counts['exported']} exported, {counts['skipped']} already up to date, "
          f"{counts['failed']} failed.")
    return 1 if counts["failed"] else 0


def make_resume_preview():
    """Render page 1 of files/resume.pdf to files/resume-preview.jpg for the home page.

    Replace files/resume.pdf with a new version and re-run this script to update it.
    """
    files = SITE_IMAGES.parent / "files"
    pdf, preview = files / "resume.pdf", files / "resume-preview.jpg"
    if not pdf.exists() or (preview.exists() and preview.stat().st_mtime >= pdf.stat().st_mtime):
        return
    with tempfile.TemporaryDirectory() as tmp:
        # Quick Look renders the PDF crisply at the requested size
        subprocess.run(["qlmanage", "-t", "-s", "2200", "-o", tmp, str(pdf)], capture_output=True)
        png = Path(tmp) / (pdf.name + ".png")
        if not png.exists():
            print("  ! could not render a preview of files/resume.pdf")
            return
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "88", str(png),
                        "--out", str(preview)], capture_output=True)
    print(f"  files/resume.pdf  ->  files/{preview.name}")


def write_image_list():
    """Write js/image-list.js: every image on the site, grouped by folder.

    The website reads this so a project can show "every image in its folder" without
    you typing file names, and so it can warn about file names that don't exist.
    """
    library = {}
    for f in sorted(SITE_IMAGES.rglob("*")):
        if f.is_file() and f.suffix.lower() in {".jpg", ".png", ".svg", ".webp"}:
            folder = f.parent.relative_to(SITE_IMAGES).as_posix()
            library.setdefault(folder, []).append(f.name)
    lines = ["// Made automatically by scripts/export_images.py. Don't edit by hand.",
             "window.IMAGE_LIBRARY = {"]
    for folder, names in library.items():
        lines.append(f'  "{folder}": [')
        lines += [f'    "{n}",' for n in names]
        lines.append("  ],")
    lines.append("};")
    out = SITE_IMAGES.parent / "js" / "image-list.js"
    out.parent.mkdir(exist_ok=True)
    out.write_text("\n".join(lines) + "\n")
    print(f"Updated {out.relative_to(PORTFOLIO)}")


if __name__ == "__main__":
    sys.exit(main())
