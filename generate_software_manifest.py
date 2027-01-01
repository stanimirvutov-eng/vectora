import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BASE = ROOT / "Software"


def find_json(folder):
    p = folder / "software.json"
    if p.is_file():
        return p
    matches = sorted(folder.glob("*.json"))
    return matches[0] if matches else None


DOWNLOAD_EXTENSIONS = {".exe", ".zip", ".7z", ".rar", ".msi", ".msix"}


def is_download_file(path):
    name = path.name.lower()
    if path.suffix.lower() in DOWNLOAD_EXTENSIONS:
        return True
    return ".7z." in name and name.rsplit(".", 1)[-1].isdigit()


def collect_downloads(folder):
    return sorted(
        (p for p in folder.iterdir() if p.is_file() and is_download_file(p)),
        key=lambda p: p.name.lower()
    )


items = []
if BASE.is_dir():
    for folder in sorted((p for p in BASE.iterdir() if p.is_dir() and not p.name.startswith(".")), key=lambda p: p.name.lower()):
        jp = find_json(folder)
        info = {}
        if jp:
            try:
                info = json.loads(jp.read_text(encoding="utf-8"))
            except (json.JSONDecodeError, OSError):
                info = {}

        download_files = collect_downloads(folder)
        exes = [p for p in download_files if p.suffix.lower() == ".exe"]
        downloads = [p.relative_to(ROOT).as_posix() for p in download_files]
        icon = folder / str(info.get("icon", "")) if info.get("icon") else None
        icon_web = icon.relative_to(ROOT).as_posix() if icon and icon.is_file() else None
        preview_value = str(info.get("preview", ""))
        preview = folder / preview_value if preview_value and not preview_value.startswith(("images/", "http://", "https://")) else None
        if preview_value.startswith("images/"):
            preview_web = preview_value
        elif preview and preview.is_file():
            preview_web = preview.relative_to(ROOT).as_posix()
        else:
            preview_web = None

        items.append({
            "id": folder.name,
            "folder": folder.name,
            "title": str(info.get("title") or folder.name),
            "titleEn": str(info.get("titleEn") or info.get("title") or folder.name),
            "tag": str(info.get("tag") or "Софтуер"),
            "tagEn": str(info.get("tagEn") or info.get("tag") or "Software"),
            "subtitle": str(info.get("subtitle") or ""),
            "subtitleEn": str(info.get("subtitleEn") or info.get("subtitle") or ""),
            "description": str(info.get("description") or ""),
            "descriptionEn": str(info.get("descriptionEn") or info.get("description") or ""),
            "author": str(info.get("author") or "Stanimir Vutov"),
            "email": str(info.get("email") or "Stenly_W@abv.bg"),
            "website": str(info.get("website") or "VECTORA — https://stanimirvutov-eng.github.io/vectora/index.html"),
            "version": str(info.get("version") or "v1.0.0"),
            "platform": str(info.get("platform") or "Windows"),
            "license": str(info.get("license") or "Безплатно"),
            "licenseEn": str(info.get("licenseEn") or info.get("license") or "Free"),
            "icon": icon_web,
            "preview": preview_web,
            "exe": str(info.get("exe") or (exes[0].name if exes else "")),
            "downloads": downloads,
            "features": info.get("features", []) if isinstance(info.get("features"), list) else [],
            "featuresEn": info.get("featuresEn", []) if isinstance(info.get("featuresEn"), list) else [],
        })

manifest = {"software": items}
json_text = json.dumps(manifest, ensure_ascii=False, indent=2)
(ROOT / "software.json").write_text(json_text, encoding="utf-8")
js_text = "window.VECTORA_SOFTWARE = " + json.dumps(items, ensure_ascii=False) + ";\n"
(ROOT / "software-manifest.js").write_text(js_text, encoding="utf-8")
print(f"Generated software.json and software-manifest.js with {len(items)} app(s)")
