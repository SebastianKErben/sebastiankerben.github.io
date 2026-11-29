#!/usr/bin/env python3
"""Add photos to an album on the site.

Resizes each photo for the web, strips all metadata (including GPS location),
writes it to assets/photos/<album>/ and records it in _data/photos/<album>.json.
Creates _albums/<album>.md if the album doesn't exist yet.

Setup (once):
    python3 -m venv .venv && .venv/bin/pip install pillow

Usage:
    .venv/bin/python scripts/add_photos.py <album-slug> <photo or folder> [...] [--title "Album title"]

Examples:
    .venv/bin/python scripts/add_photos.py lisbon ~/Pictures/Export/Lisbon --title "Lisbon"
    .venv/bin/python scripts/add_photos.py lisbon ~/Desktop/extra-shot.jpg

Running it again with the same photo replaces the image but keeps the caption you wrote.
"""
import argparse
import json
import re
import sys
import unicodedata
from datetime import date
from fractions import Fraction
from pathlib import Path

try:
    from PIL import Image, ImageOps, ExifTags
except ImportError:
    sys.exit("Pillow is missing. Run: python3 -m venv .venv && .venv/bin/pip install pillow")

ROOT = Path(__file__).resolve().parent.parent
FULL_EDGE = 2400   # long edge of the image shown in the lightbox
THUMB_EDGE = 900   # long edge of the gallery thumbnail
QUALITY = 84
EXTENSIONS = {".jpg", ".jpeg", ".png", ".tif", ".tiff", ".webp"}


def slugify(text):
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-") or "photo"


def collect(paths):
    files = []
    for p in map(Path, paths):
        p = p.expanduser()
        if p.is_dir():
            files += sorted(f for f in p.iterdir() if f.suffix.lower() in EXTENSIONS)
        elif p.suffix.lower() in EXTENSIONS:
            files.append(p)
        else:
            print(f"  skipped {p} (unsupported file type; export HEIC/RAW as JPEG first)")
    return files


def exif_summary(img):
    """Short camera line like 'Fujifilm X100V · 23mm · f/2 · 1/250s · ISO 400'. No location data."""
    try:
        raw = img.getexif()
        info = {ExifTags.TAGS.get(k, k): v for k, v in raw.items()}
        info.update({ExifTags.TAGS.get(k, k): v for k, v in raw.get_ifd(ExifTags.IFD.Exif).items()})
    except Exception:
        return "", None
    parts = []
    make, model = str(info.get("Make", "")).strip(), str(info.get("Model", "")).strip()
    if model:
        parts.append(model if make.split(" ")[0].lower() in model.lower() else f"{make} {model}".strip())
    if info.get("FocalLength"):
        parts.append(f"{float(info['FocalLength']):g}mm")
    if info.get("FNumber"):
        parts.append(f"f/{float(info['FNumber']):g}")
    if info.get("ExposureTime"):
        t = float(info["ExposureTime"])
        parts.append(f"{t:g}s" if t >= 1 else f"1/{round(1 / t)}s" if t else "")
    if info.get("ISOSpeedRatings"):
        parts.append(f"ISO {info['ISOSpeedRatings']}")
    taken = str(info.get("DateTimeOriginal", "")).split(" ")[0].replace(":", "-") or None
    return " · ".join(p for p in parts if p), taken


def save(img, path, edge):
    out = img.copy()
    out.thumbnail((edge, edge), Image.LANCZOS)
    out.save(path, "JPEG", quality=QUALITY, optimize=True, progressive=True)  # no exif passed => stripped
    return out.size


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("album", help="album slug, e.g. lisbon-2026")
    ap.add_argument("photos", nargs="+", help="image files or folders")
    ap.add_argument("--title", help="album title (only used when the album is new)")
    args = ap.parse_args()

    album = slugify(args.album)
    out_dir = ROOT / "assets" / "photos" / album
    out_dir.mkdir(parents=True, exist_ok=True)
    data_file = ROOT / "_data" / "photos" / f"{album}.json"
    data_file.parent.mkdir(parents=True, exist_ok=True)
    entries = json.loads(data_file.read_text()) if data_file.exists() else []
    by_file = {e["file"]: e for e in entries}

    files = collect(args.photos)
    if not files:
        sys.exit("No photos found.")

    for src in files:
        name = slugify(src.stem)
        with Image.open(src) as im:
            exif, taken = exif_summary(im)
            im = ImageOps.exif_transpose(im).convert("RGB")
            w, h = save(im, out_dir / f"{name}.jpg", FULL_EDGE)
            tw, th = save(im, out_dir / f"{name}-thumb.jpg", THUMB_EDGE)
        entry = by_file.get(name, {"file": name, "caption": "", "alt": ""})
        entry.update({
            "src": f"/assets/photos/{album}/{name}.jpg",
            "thumb": f"/assets/photos/{album}/{name}-thumb.jpg",
            "width": w, "height": h, "thumb_width": tw, "thumb_height": th,
            "exif": exif, "taken": taken,
        })
        if name not in by_file:
            entries.append(entry)
            by_file[name] = entry
        print(f"  {src.name} -> {name}.jpg ({w}x{h})")

    data_file.write_text(json.dumps(entries, indent=2, ensure_ascii=False) + "\n")

    album_md = ROOT / "_albums" / f"{album}.md"
    if not album_md.exists():
        title = args.title or album.replace("-", " ").title()
        album_md.parent.mkdir(exist_ok=True)
        album_md.write_text(
            f"---\ntitle: \"{title}\"\ndate: {date.today()}\nyear: {date.today().year}\n"
            f"location: \"\"\ncover: {entries[0]['file']}\n---\n"
            "Optional: a few sentences about this series.\n"
        )
        print(f"Created {album_md.relative_to(ROOT)} - edit title, location and text there.")

    print(f"\n{len(files)} photo(s) in '{album}'. Captions and alt texts: {data_file.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
