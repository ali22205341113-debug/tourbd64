import json
import os
import subprocess
import sys

try:
    from PIL import Image, ImageOps
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "Pillow"])
    from PIL import Image, ImageOps

PROJECT_DIR = r"C:\Users\User\bd64-tourism-nextjs"
IMAGES_DIR = os.path.join(PROJECT_DIR, "public", "images")
JSON_PATH = os.path.join(PROJECT_DIR, "src", "data", "districts.json")
TARGET_SIZE = (1200, 750)

os.makedirs(IMAGES_DIR, exist_ok=True)

def resize_and_optimize(img_path):
    try:
        with Image.open(img_path) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            fitted = ImageOps.fit(im, TARGET_SIZE, method=Image.Resampling.LANCZOS)
            out_jpg = os.path.splitext(img_path)[0] + ".jpg"
            fitted.save(out_jpg, format="JPEG", quality=88, optimize=True)
            return out_jpg
    except Exception as exc:
        print(f"Skipped {img_path}: {exc}")
        return None

def main():
    updated = 0
    for root, _, files in os.walk(IMAGES_DIR):
        for fn in files:
            if os.path.splitext(fn)[1].lower() in {".jpg", ".jpeg", ".png", ".webp"}:
                if resize_and_optimize(os.path.join(root, fn)):
                    updated += 1

    if os.path.exists(JSON_PATH):
        with open(JSON_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
        for d in data:
            for s in d.get("spots", []):
                if s.get("image_filename"):
                    s["image_filename"] = os.path.splitext(s["image_filename"])[0] + ".jpg"
            for h in d.get("hotels", []):
                if h.get("image_filename"):
                    h["image_filename"] = os.path.splitext(h["image_filename"])[0] + ".jpg"
        with open(JSON_PATH, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

    print(f"Optimized {updated} images to {TARGET_SIZE[0]}x{TARGET_SIZE[1]}.")

if __name__ == "__main__":
    main()