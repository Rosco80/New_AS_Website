"""Print the kit playbooks (scripts/kits/pdf/*.html) to public/kits/*.pdf with headless
Chrome, and save a page-1 preview for the /features cards to public/kits/previews/.

Usage: python scripts/kits/build_pdfs.py [name ...]   (names without .html; default: all)
"""
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "scripts" / "kits" / "pdf"
OUT = ROOT / "public" / "kits"
PREVIEWS = OUT / "previews"
CHROME = Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe")

# Playbook file -> kit id used for the preview image name.
KITS = {
    "whatsapp-lead-leakage-playbook": "whatsapp-lead-leakage",
    "myinvois-readiness-kit": "myinvois-readiness",
    "manual-ap-cost-sop": "manual-ap-cost",
    "clinic-no-show-recovery-kit": "clinic-no-show",
}


def chrome(*args: str) -> None:
    subprocess.run(
        [str(CHROME), "--headless=new", "--disable-gpu", "--hide-scrollbars", "--run-all-compositor-stages-before-draw",
         "--virtual-time-budget=8000", *args],
        check=True,
        capture_output=True,
    )


def build(name: str) -> None:
    html = SRC / f"{name}.html"
    url = html.as_uri()
    pdf = OUT / f"{name}.pdf"
    chrome("--no-pdf-header-footer", f"--print-to-pdf={pdf}", url)

    # A4 at 96 dpi is 794 x 1123 px. Shoot at 2x, keep the top of page 1, crop to the card ratio.
    with tempfile.TemporaryDirectory() as tmp:
        shot = Path(tmp) / "shot.png"
        chrome("--force-device-scale-factor=2", "--window-size=794,1123", f"--screenshot={shot}", url)
        img = Image.open(shot).convert("RGB")
        w = img.width
        crop = img.crop((0, 0, w, round(w * 520 / 800)))
        crop = crop.resize((800, 520), Image.LANCZOS)
        PREVIEWS.mkdir(parents=True, exist_ok=True)
        crop.save(PREVIEWS / f"{KITS[name]}.webp", "WEBP", quality=82, method=6)
    print(f"built {pdf.relative_to(ROOT)} + preview")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name in sys.argv[1:] or KITS:
        build(name)
