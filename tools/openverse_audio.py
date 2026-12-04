#!/usr/bin/env python3
"""Search and download free SFX and music from Openverse (https://openverse.org).

Only returns audio that may be used commercially AND edited (CC0, CC BY, CC BY-SA,
public domain), so everything found is safe for a monetised channel as long as the
credit line is posted in the video description.

Search:
  python3 tools/openverse_audio.py search "whoosh" --kind sfx
  python3 tools/openverse_audio.py search "upbeat electronic" --kind music --max-seconds 180
  python3 tools/openverse_audio.py search "pop" --kind sfx --cc0        # no credit needed

Download (use the id from the search results):
  python3 tools/openverse_audio.py get <id> --folder whooshes --name whoosh_fast
  python3 tools/openverse_audio.py get <id> --kind music --name upbeat_corporate

Downloads go to assets/sfx/<folder>/ or assets/music/, and every download is logged
with its licence and credit line in assets/sfx/CREDITS.md or assets/music/LICENSES.md.
"""
import argparse
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path

API = "https://api.openverse.org/v1/audio/"
ROOT = Path(__file__).resolve().parent.parent
UA = "ai-video-editing-workspace/1.0"


def fetch_json(url, tries=3):
    import time
    for i in range(tries):
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429 and i < tries - 1:
                time.sleep(5 * (i + 1))  # Openverse rate limit: wait and retry
                continue
            sys.exit(f"Openverse error {e.code}: {e.reason}. Try again in a minute.")


def secs(ms):
    return round((ms or 0) / 1000, 1)


def search(a):
    params = {
        "q": a.query,
        "license_type": "commercial,modification",
        "page_size": a.limit,
    }
    if a.cc0:
        params["license"] = "cc0,pdm"
    if a.kind == "sfx":
        params["source"] = "freesound"
    elif a.kind == "music":
        params["source"] = "jamendo"
    url = API + "?" + urllib.parse.urlencode(params)
    data = fetch_json(url)
    rows = [r for r in data.get("results", [])
            if not a.max_seconds or secs(r.get("duration")) <= a.max_seconds]
    if not rows:
        print("No results. Try other words, or drop --cc0 / --max-seconds.")
        return
    print(f"{data.get('result_count')} matches, showing {len(rows)}:\n")
    for r in rows:
        lic = f"{r['license'].upper()} {r.get('license_version') or ''}".strip()
        print(f"{r['id']}  {secs(r.get('duration')):>6}s  {lic:<10} {r['source']:<9} {r['title'][:50]}")
        print(f"      by {r.get('creator') or 'unknown'} | preview: {r['url']}")


def safe(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:50] or "audio"


def get(a):
    r = fetch_json(API + a.id + "/")
    if r["license"] in ("by-nc", "by-nd", "by-nc-sa", "by-nc-nd", "sampling+", "nc-sampling+"):
        sys.exit(f"Refusing: licence {r['license']} does not allow commercial use and editing.")
    ext = (r.get("filetype") or "mp3").lower()
    ext = {"mp32": "mp3", "mpeg": "mp3"}.get(ext, ext)  # Jamendo reports "mp32" for its MP3 stream
    name = safe(a.name or r["title"])
    if a.kind == "music":
        out_dir = ROOT / "assets" / "music"
        log = out_dir / "LICENSES.md"
    else:
        out_dir = ROOT / "assets" / "sfx" / (a.folder or "openverse")
        log = ROOT / "assets" / "sfx" / "CREDITS.md"
    out_dir.mkdir(parents=True, exist_ok=True)
    out = out_dir / f"{name}_openverse-{r['source']}.{ext}"
    req = urllib.request.Request(r["url"], headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as resp:
        out.write_bytes(resp.read())

    if r["license"] == "pdm":
        lic = "Public domain"
    elif r["license"] == "cc0":
        lic = "CC0 1.0"
    else:
        lic = f"CC {r['license'].upper()} {r.get('license_version') or ''}".strip()
    if r["license"] in ("cc0", "pdm"):
        credit = "none needed"
    else:
        credit = (r.get("attribution") or f'"{r["title"]}" by {r.get("creator")} ({lic})').replace("\n", " ")
    if not log.exists():
        log.write_text("# Credits for free (Openverse) audio\n\n| File | Title | Creator | Licence | Source page | Credit line for the video description | Downloaded |\n|---|---|---|---|---|---|---|\n")
    text = log.read_text()
    if "| Credit line" not in text:
        text = text.rstrip("\n") + "\n\n## Free audio from Openverse\n\n| File | Title | Creator | Licence | Source page | Credit line for the video description | Downloaded |\n|---|---|---|---|---|---|---|\n"
    row = (f"| `{out.relative_to(ROOT)}` | {r['title']} | {r.get('creator') or ''} | {lic} | "
           f"{r.get('foreign_landing_url') or ''} | {credit} | {date.today()} |\n")
    log.write_text(text.rstrip("\n") + "\n" + row)
    print(f"Saved {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)")
    print(f"Licence: {lic}. Credit: {credit}")
    print(f"Logged in {log.relative_to(ROOT)}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("search")
    s.add_argument("query")
    s.add_argument("--kind", choices=["sfx", "music", "any"], default="sfx")
    s.add_argument("--cc0", action="store_true", help="only CC0 / public domain (no credit needed)")
    s.add_argument("--max-seconds", type=float, default=0)
    s.add_argument("--limit", type=int, default=10)
    g = sub.add_parser("get")
    g.add_argument("id")
    g.add_argument("--kind", choices=["sfx", "music"], default="sfx")
    g.add_argument("--folder", help="sub-folder of assets/sfx, e.g. whooshes")
    g.add_argument("--name", help="short file name, e.g. whoosh_fast")
    a = ap.parse_args()
    search(a) if a.cmd == "search" else get(a)


if __name__ == "__main__":
    main()
