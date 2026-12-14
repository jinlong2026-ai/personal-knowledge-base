#!/usr/bin/env python3
"""Validate knowledge documents under docs/ against schemas/note.schema.json.

Errors block publishing; warnings (duplicate titles/source URLs, dead
external links) are reported but do not fail unless --strict is given.
Format validation only: passing does NOT mean article facts are verified.
Standard library only.
"""
import argparse
import datetime
import json
import pathlib
import re
import sys
import urllib.request

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from build_index import parse_front_matter  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
ID_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
LINK_RE = re.compile(r"!?\[[^\]]*\]\(([^)\s]+)[^)]*\)")
SOURCES_REQUIRING_URL = {"Threads", "網路文章", "論文"}


def load_schema(root):
    return json.loads((root / "schemas" / "note.schema.json").read_text(encoding="utf-8"))


def validate(root, check_external=False):
    errors, warnings = [], []
    schema = load_schema(root)
    required = schema["required"]
    docs = sorted((root / "docs").rglob("*.md"))
    ids, titles, urls = {}, {}, {}
    notes = []
    for path in docs:
        rel = path.relative_to(root)
        text = path.read_text(encoding="utf-8")
        try:
            meta, body = parse_front_matter(text, path)
        except ValueError as exc:
            errors.append(str(exc))
            continue
        notes.append((meta, body, rel))
        for field in required:
            if field not in meta or meta[field] in ("", None):
                if field == "source_url":
                    continue  # may be empty for original notes; checked below
                errors.append(f"{rel}: missing required field '{field}'")
        nid = meta.get("id", "")
        if nid and not ID_RE.match(str(nid)):
            errors.append(f"{rel}: id '{nid}' must be lowercase letters, digits and hyphens")
        if nid in ids:
            errors.append(f"{rel}: duplicate id '{nid}' (also in {ids[nid]})")
        ids[nid] = rel
        title = str(meta.get("title", "")).strip()
        if title in titles:
            warnings.append(f"{rel}: duplicate title '{title}' (also in {titles[title]})")
        titles[title] = rel
        url = str(meta.get("source_url", "")).strip()
        if url:
            if url in urls:
                warnings.append(f"{rel}: duplicate source_url {url} (also in {urls[url]})")
            urls[url] = rel
            if not url.startswith(("http://", "https://")):
                errors.append(f"{rel}: source_url is not an http(s) URL: {url}")
        elif meta.get("source") in SOURCES_REQUIRING_URL:
            errors.append(f"{rel}: source '{meta.get('source')}' requires a source_url")
        tags = meta.get("tags")
        if not isinstance(tags, list) or not tags or not all(isinstance(t, str) and t for t in tags):
            errors.append(f"{rel}: tags must be a non-empty list of strings")
        elif len(set(tags)) != len(tags):
            warnings.append(f"{rel}: duplicate tags {tags}")
        for field in ("created_at", "updated_at"):
            value = str(meta.get(field, ""))
            if not DATE_RE.match(value):
                errors.append(f"{rel}: {field} '{value}' is not YYYY-MM-DD")
            else:
                try:
                    datetime.date.fromisoformat(value)
                except ValueError:
                    errors.append(f"{rel}: {field} '{value}' is not a real date")
        if str(meta.get("updated_at", "")) < str(meta.get("created_at", "")):
            warnings.append(f"{rel}: updated_at is before created_at")
        note_type = meta.get("note_type")
        if note_type not in (None, "source", "research", "synthesis"):
            errors.append(f"{rel}: note_type '{note_type}' must be source/research/synthesis")
        if note_type is None:
            warnings.append(f"{rel}: note_type not set (source/research/synthesis)")
        vstatus = meta.get("verification_status")
        if vstatus not in (None, "已查證", "待查證", "無法查證", "存在爭議"):
            errors.append(f"{rel}: invalid verification_status '{vstatus}'")
        review = str(meta.get("review_after", ""))
        if review and not DATE_RE.match(review):
            errors.append(f"{rel}: review_after '{review}' is not YYYY-MM-DD")
        elif review and review < datetime.date.today().isoformat():
            warnings.append(f"{rel}: review_after {review} has passed; re-verify")
        evidence = meta.get("evidence")
        if note_type == "research" and not evidence:
            warnings.append(f"{rel}: research note without structured evidence records")
        if evidence is not None:
            if not isinstance(evidence, list):
                errors.append(f"{rel}: evidence must be a list")
            else:
                for i, ev in enumerate(evidence):
                    for f in ("claim", "source_url", "source_type", "published_at",
                              "checked_at", "verification_status", "evidence_note"):
                        if f not in ev:
                            errors.append(f"{rel}: evidence[{i}] missing '{f}'")
                    if ev.get("verification_status") not in \
                            ("已查證", "待查證", "無法查證", "存在爭議"):
                        errors.append(f"{rel}: evidence[{i}] invalid verification_status")
                    if ev.get("verification_status") == "已查證" and not ev.get("source_url"):
                        errors.append(f"{rel}: evidence[{i}] marked verified without source_url")
                    if ev.get("published_at") and not DATE_RE.match(str(ev["published_at"])):
                        errors.append(f"{rel}: evidence[{i}] published_at not YYYY-MM-DD")
        if not body.strip():
            errors.append(f"{rel}: empty Markdown body")
        if body.count("```") % 2:
            errors.append(f"{rel}: unclosed code fence (Markdown may not parse)")
        for target in LINK_RE.findall(body):
            if target.startswith(("http://", "https://")):
                if check_external:
                    try:
                        req = urllib.request.Request(target, method="HEAD",
                                                     headers={"User-Agent": "kb-validate"})
                        with urllib.request.urlopen(req, timeout=10) as resp:
                            if resp.status >= 400:
                                warnings.append(f"{rel}: external link HTTP {resp.status}: {target}")
                    except Exception as exc:  # noqa: BLE001 - warning only
                        warnings.append(f"{rel}: external link unreachable ({exc}): {target}")
                continue
            if target.startswith(("#", "mailto:")):
                continue
            local = (path.parent / target.split("#")[0]).resolve()
            if not local.exists():
                errors.append(f"{rel}: local link/image not found: {target}")
    REL_TYPES = {"related_to", "supports", "contradicts", "extends",
                 "compares_with", "depends_on", "applies_to", "updates"}
    for meta, body, rel in notes:
        for i, r in enumerate(meta.get("relations") or []):
            for f in ("target", "type", "reason"):
                if not r.get(f):
                    errors.append(f"{rel}: relations[{i}] missing '{f}'")
            if r.get("type") not in REL_TYPES:
                errors.append(f"{rel}: relations[{i}] invalid type '{r.get('type')}'")
            if r.get("target") == meta.get("id"):
                errors.append(f"{rel}: relations[{i}] points to itself")
            elif r.get("target") not in ids:
                errors.append(f"{rel}: relations[{i}] target '{r.get('target')}' does not exist")
    # JSON index consistency
    index_path = root / "data" / "notes.json"
    if not index_path.exists():
        errors.append("data/notes.json missing; run scripts/build_index.py")
    else:
        try:
            index = json.loads(index_path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"data/notes.json is not valid JSON: {exc}")
            index = []
        index_ids = [n.get("id") for n in index]
        if sorted(index_ids) != sorted(ids):
            errors.append("data/notes.json ids do not match Markdown ids; "
                          "run scripts/build_index.py")
        by_id = {m["id"]: (m, b) for m, b, _ in notes if m.get("id")}
        for note in index:
            meta_body = by_id.get(note.get("id"))
            if not meta_body:
                continue
            meta, body = meta_body
            if note.get("title") != meta.get("title") or \
               note.get("content", "").strip() != body.strip():
                errors.append(f"data/notes.json entry '{note.get('id')}' differs from "
                              "Markdown; run scripts/build_index.py")
    return errors, warnings


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", default=str(ROOT))
    parser.add_argument("--check-external", action="store_true",
                        help="also HEAD-check external links (warnings only)")
    parser.add_argument("--strict", action="store_true",
                        help="treat warnings as errors")
    args = parser.parse_args()
    errors, warnings = validate(pathlib.Path(args.root), args.check_external)
    for w in warnings:
        print(f"WARNING: {w}")
    for e in errors:
        print(f"ERROR: {e}")
    print(f"validation: {len(errors)} error(s), {len(warnings)} warning(s) "
          "(format check only; facts are not verified by this tool)")
    if errors or (args.strict and warnings):
        sys.exit(1)


if __name__ == "__main__":
    main()
