import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BASE = ROOT / "Proekts"
IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"}
AUDIO_EXTS = {".mp3", ".wav", ".ogg", ".m4a", ".aac", ".flac"}
VIDEO_EXTS = {".mp4", ".webm", ".ogv", ".mov"}


def slug(name):
    value = name.lower()
    result = []
    last_dash = False
    for char in value:
        if char.isalnum() or char in "_-":
            result.append(char)
            last_dash = False
        elif not last_dash:
            result.append("-")
            last_dash = True
    return "".join(result).strip("-")


def pretty_name(name):
    return " ".join(part[:1].upper() + part[1:] for part in name.replace("-", " ").replace("_", " ").split())


def find_folder(project_dir, names):
    for name in names:
        folder = project_dir / name
        if folder.is_dir():
            return folder
    return None


def collect(folder, exts):
    if folder is None or not folder.is_dir():
        return []
    files = []
    for path in sorted(folder.rglob("*")):
        if path.is_file() and path.suffix.lower() in exts:
            files.append(path.relative_to(ROOT).as_posix())
    return files


projects = []
if BASE.is_dir():
    for folder in sorted((p for p in BASE.iterdir() if p.is_dir() and not p.name.startswith(".")), key=lambda p: p.name.lower()):
        preferred = folder / "project.json"
        json_files = [preferred] if preferred.is_file() else sorted(folder.glob("*.json"))
        info = {}
        if json_files:
            try:
                info = json.loads(json_files[0].read_text(encoding="utf-8"))
            except (json.JSONDecodeError, OSError):
                info = {}

        title = str(info.get("title") or pretty_name(folder.name))
        title_en = str(info.get("titleEn") or title)
        description = str(info.get("description") or "")
        description_en = str(info.get("descriptionEn") or description)

        images_folder = find_folder(folder, ["Images", "Snimki", "images", "snimki", "Media", "Files", "media", "files"])
        # WAV и аудио файлове са в папка Sounds, Zvutsi или Media.
        audio_folder = find_folder(folder, ["Audio", "Zvutsi", "audio", "zvutsi", "Sounds", "sounds"])
        videos_folder = find_folder(folder, ["Videos", "Filmi", "video", "videos", "filmi"])

        media_folder = find_folder(folder, ["Media", "media"])
        images = collect(images_folder, IMAGE_EXTS)
        # Рекурсивно намери аудио навсякъде в проекта, включително папки Sounds/Zvutsi/Media.
        audio = collect(audio_folder, AUDIO_EXTS)
        if not audio:
            audio = collect(folder, AUDIO_EXTS)
        if not audio_folder and media_folder:
            audio = collect(media_folder, AUDIO_EXTS)
        videos = collect(videos_folder, VIDEO_EXTS)
        if not videos and media_folder:
            videos = collect(media_folder, VIDEO_EXTS)

        projects.append({
            "id": slug(folder.name),
            "folder": folder.name,
            "title": title,
            "titleEn": title_en,
            "description": description,
            "descriptionEn": description_en,
            "author": str(info.get("author") or "Stanimir Vutov"),
            "email": str(info.get("email") or "Stenly_W@abv.bg"),
            "website": str(info.get("website") or "VECTORA — https://stanimirvutov-eng.github.io/vectora/index.html"),
            "version": str(info.get("version") or "v1.1.1"),
            "date": str(info.get("date") or ""),
            "tags": info.get("tags", []) if isinstance(info.get("tags"), list) else [],
            "tagsEn": info.get("tagsEn", []) if isinstance(info.get("tagsEn"), list) else [],
            "links": info.get("links", []) if isinstance(info.get("links"), list) else [],
            "images": images,
            "audio": audio,
            "videos": videos,
        })

manifest = {"projects": projects}
manifest_json = json.dumps(manifest, ensure_ascii=False, indent=2)
(ROOT / "projects.json").write_text(manifest_json, encoding="utf-8")
js_manifest = "window.VECTORA_PROJECTS = " + json.dumps(projects, ensure_ascii=False) + ";\n"
(ROOT / "projects-manifest.js").write_text(js_manifest, encoding="utf-8")
print(f"Generated projects.json and projects-manifest.js with {len(projects)} project(s)")
