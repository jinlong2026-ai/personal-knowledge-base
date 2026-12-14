#!/usr/bin/env python3
"""Generate data/notes.json from Markdown files under docs/.

Markdown with YAML Front Matter is the single source of truth.
data/notes.json is a generated file; do not edit it by hand.
Uses only the Python standard library.
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OUT = ROOT / "data" / "notes.json"
REQUIRED = ["id", "title", "source", "category", "tags", "author",
            "created_at", "updated_at", "summary", "source_url"]


def parse_scalar(value):
    value = value.strip()
    if value.startswith("[") and value.endswith("]"):
        inner = value[1:-1].strip()
        if not inner:
            return []
        return [parse_scalar(part) for part in split_list(inner)]
    if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
        try:
            return json.loads(value) if value[0] == '"' else value[1:-1]
        except json.JSONDecodeError:
            return value[1:-1]
    return value


def split_list(inner):
    parts, buf, quote = [], "", None
    for ch in inner:
        if quote:
            buf += ch
            if ch == quote:
                quote = None
        elif ch in "\"'":
            quote = ch
            buf += ch
        elif ch == ",":
            parts.append(buf)
            buf = ""
        else:
            buf += ch
    if buf.strip():
        parts.append(buf)
    return parts


def parse_front_matter(text, path):
    if not text.startswith("---\n"):
        raise ValueError(f"{path}: missing YAML Front Matter")
    end = text.find("\n---\n", 4)
    if end == -1:
        raise ValueError(f"{path}: unterminated YAML Front Matter")
    meta = {}
    current_list = None
    current_item = None
    for line in text[4:end].splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        stripped = line.strip()
        if stripped.startswith("- ") and current_list is not None:
            current_item = {}
            meta[current_list].append(current_item)
            stripped = stripped[2:].strip()
            if not stripped:
                continue
        if line[:1] in (" ", "\t") and current_item is not None:
            key, sep, value = stripped.partition(":")
            if not sep:
                raise ValueError(f"{path}: invalid front matter line: {line!r}")
            current_item[key.strip()] = parse_scalar(value)
            continue
        current_list, current_item = None, None
        key, sep, value = line.partition(":")
        if not sep:
            raise ValueError(f"{path}: invalid front matter line: {line!r}")
        if value.strip() == "":
            meta[key.strip()] = []
            current_list = key.strip()
        else:
            meta[key.strip()] = parse_scalar(value)
    body = text[end + 5:].lstrip("\n")
    return meta, body


def main():
    notes, seen = [], {}
    for path in sorted(DOCS.rglob("*.md")):
        meta, body = parse_front_matter(path.read_text(encoding="utf-8"), path)
        missing = [k for k in REQUIRED if k not in meta]
        if missing:
            raise ValueError(f"{path}: missing front matter fields: {missing}")
        note_id = meta["id"]
        if note_id in seen:
            raise ValueError(f"duplicate id {note_id!r}: {seen[note_id]} and {path}")
        seen[note_id] = path
        created = str(meta["created_at"])
        note = {
            "id": note_id,
            "title": meta["title"],
            "source": meta["source"],
            "category": meta["category"],
            "tags": meta["tags"],
            "author": meta["author"],
            "url": meta["source_url"],
            "date": created[:10],
            "summary": meta["summary"],
            "content": body.rstrip() + "\n",
            "created_at": created,
            "updated_at": str(meta["updated_at"]),
            "source_url": meta["source_url"],
        }
        if meta.get("parentTag"):
            note["parentTag"] = meta["parentTag"]
        for extra in ("note_type", "verification_status", "review_after", "evidence", "relations"):
            if meta.get(extra):
                note[extra] = meta[extra]
        notes.append(note)
    notes.sort(key=lambda n: (n["date"], n["id"]), reverse=True)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(notes, ensure_ascii=False, indent=2) + "\n",
                   encoding="utf-8")
    print(f"generated {OUT.relative_to(ROOT)} with {len(notes)} notes")


if __name__ == "__main__":
    try:
        main()
    except ValueError as exc:
        print(f"error: {exc}", file=sys.stderr)
        sys.exit(1)
