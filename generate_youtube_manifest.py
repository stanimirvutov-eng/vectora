import json
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CHANNEL_ID = "UCp8s3KAOBXAMq-Gvs3La3BQ"  # @StenlyTest
FEED_URL = "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL_ID

NS = {
    "atom": "http://www.w3.org/2005/Atom",
    "yt": "http://www.youtube.com/xml/schemas/2015",
    "media": "http://search.yahoo.com/mrss/",
}


def fetch_feed():
    req = urllib.request.Request(
        FEED_URL,
        headers={"User-Agent": "Mozilla/5.0 (compatible; VECTORA/1.0)"},
    )
    with urllib.request.urlopen(req, timeout=15) as response:
        return response.read()


def parse_videos(xml_bytes):
    root = ET.fromstring(xml_bytes)
    videos = []
    for entry in root.findall("atom:entry", NS):
        video_id = (entry.findtext("yt:videoId", default="", namespaces=NS) or "").strip()
        if not video_id:
            continue

        title = (entry.findtext("atom:title", default="", namespaces=NS) or "").strip() or video_id
        published = (entry.findtext("atom:published", default="", namespaces=NS) or "").strip()

        link = ""
        for link_el in entry.findall("atom:link", NS):
            if link_el.get("rel") in (None, "alternate") and link_el.get("href"):
                link = link_el.get("href")
                break
        if not link:
            link = "https://www.youtube.com/watch?v=" + video_id

        thumb = ""
        thumb_el = entry.find("media:group/media:thumbnail", NS)
        if thumb_el is not None and thumb_el.get("url"):
            thumb = thumb_el.get("url")
        if not thumb:
            thumb = "https://i.ytimg.com/vi/" + video_id + "/hqdefault.jpg"

        videos.append({
            "id": video_id,
            "title": title,
            "url": link,
            "thumb": thumb,
            "published": published,
        })
    return videos


def main():
    try:
        xml_bytes = fetch_feed()
        videos = parse_videos(xml_bytes)
    except Exception as exc:
        print(f"YouTube feed error: {exc}", file=sys.stderr)
        return 1

    if not videos:
        print("YouTube feed is empty or could not be parsed.", file=sys.stderr)
        return 1

    payload = {"channelId": CHANNEL_ID, "videos": videos}
    (ROOT / "youtube.json").write_text(
        json.dumps(payload, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    js = "window.VECTORA_YOUTUBE_FEED = " + json.dumps(payload, ensure_ascii=False) + ";\n"
    (ROOT / "youtube-manifest.js").write_text(js, encoding="utf-8")
    print(f"Generated youtube.json and youtube-manifest.js with {len(videos)} video(s)")
    for video in videos:
        print(" - " + video["id"] + " | " + video["title"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
