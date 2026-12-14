#!/usr/bin/env python3
"""Tests that scripts/validate.py detects bad knowledge data.
Run: python3 -m unittest discover -s tests -v   (standard library only)
"""
import json
import pathlib
import shutil
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import validate as validator  # noqa: E402

GOOD = '''---
id: "good-note"
title: "Good Note"
source: "筆記"
category: "測試"
tags: ["測試"]
author: "tester"
created_at: "2026-12-14"
updated_at: "2026-12-14"
summary: "A good note."
source_url: ""
note_type: "source"
---
# Good Note

Body text.
'''


class ValidateTest(unittest.TestCase):
    def setUp(self):
        self.tmp = pathlib.Path(tempfile.mkdtemp())
        (self.tmp / "docs").mkdir()
        (self.tmp / "data").mkdir()
        (self.tmp / "schemas").mkdir()
        shutil.copy(ROOT / "schemas" / "note.schema.json",
                    self.tmp / "schemas" / "note.schema.json")

    def tearDown(self):
        shutil.rmtree(self.tmp)

    def write(self, name, text):
        (self.tmp / "docs" / name).write_text(text, encoding="utf-8")

    def write_index(self, notes):
        (self.tmp / "data" / "notes.json").write_text(
            json.dumps(notes, ensure_ascii=False), encoding="utf-8")

    def good_index(self):
        self.write_index([{"id": "good-note", "title": "Good Note",
                           "content": "# Good Note\n\nBody text.\n"}])

    def test_good_data_passes(self):
        self.write("good.md", GOOD)
        self.good_index()
        errors, warnings = validator.validate(self.tmp)
        self.assertEqual(errors, [])
        self.assertEqual(warnings, [])

    def test_duplicate_id_is_error(self):
        self.write("a.md", GOOD)
        self.write("b.md", GOOD.replace("Good Note", "Other"))
        self.good_index()
        errors, _ = validator.validate(self.tmp)
        self.assertTrue(any("duplicate id" in e for e in errors))

    def test_missing_field_is_error(self):
        self.write("a.md", GOOD.replace('summary: "A good note."\n', ""))
        self.good_index()
        errors, _ = validator.validate(self.tmp)
        self.assertTrue(any("summary" in e for e in errors))

    def test_bad_date_is_error(self):
        self.write("a.md", GOOD.replace('created_at: "2026-12-14"',
                                        'created_at: "2026-13-40"'))
        self.good_index()
        errors, _ = validator.validate(self.tmp)
        self.assertTrue(any("created_at" in e for e in errors))

    def test_missing_source_url_for_web_article_is_error(self):
        self.write("a.md", GOOD.replace('source: "筆記"', 'source: "網路文章"'))
        self.good_index()
        errors, _ = validator.validate(self.tmp)
        self.assertTrue(any("source_url" in e for e in errors))

    def test_missing_local_image_is_error(self):
        self.write("a.md", GOOD + "\n![img](images/nope.png)\n")
        self.good_index()
        errors, _ = validator.validate(self.tmp)
        self.assertTrue(any("not found" in e for e in errors))

    def test_unclosed_code_fence_is_error(self):
        self.write("a.md", GOOD + "\n```python\nprint(1)\n")
        self.good_index()
        errors, _ = validator.validate(self.tmp)
        self.assertTrue(any("code fence" in e for e in errors))

    def test_duplicate_title_is_warning_not_error(self):
        self.write("a.md", GOOD)
        self.write("b.md", GOOD.replace('id: "good-note"', 'id: "other-note"'))
        self.write_index([
            {"id": "good-note", "title": "Good Note",
             "content": "# Good Note\n\nBody text.\n"},
            {"id": "other-note", "title": "Good Note",
             "content": "# Good Note\n\nBody text.\n"}])
        errors, warnings = validator.validate(self.tmp)
        self.assertEqual(errors, [])
        self.assertTrue(any("duplicate title" in w for w in warnings))

    def test_stale_index_is_error(self):
        self.write("a.md", GOOD)
        self.write_index([])
        errors, _ = validator.validate(self.tmp)
        self.assertTrue(any("notes.json" in e for e in errors))


if __name__ == "__main__":
    unittest.main()


class EvidenceTest(ValidateTest):
    def test_verified_evidence_without_source_is_error(self):
        bad = GOOD.replace('source_url: ""', '''source_url: ""
note_type: "research"
evidence:
  - claim: "x"
    source_url: ""
    source_type: "個人實測"
    published_at: ""
    checked_at: "2026-12-15"
    verification_status: "已查證"
    evidence_note: "n"''')
        self.write("a.md", bad)
        self.good_index()
        errors, _ = validator.validate(self.tmp)
        self.assertTrue(any("verified without source" in e for e in errors))

    def test_invalid_note_type_is_error(self):
        self.write("a.md", GOOD.replace('note_type: "source"',
                                        'note_type: "essay"'))
        self.good_index()
        errors, _ = validator.validate(self.tmp)
        self.assertTrue(any("note_type" in e for e in errors))


class RelationsTest(ValidateTest):
    def test_relation_to_missing_target_is_error(self):
        bad = GOOD.replace('note_type: "source"', '''note_type: "source"
relations:
  - target: "nope"
    type: "related_to"
    reason: "x"''')
        self.write("a.md", bad)
        self.good_index()
        errors, _ = validator.validate(self.tmp)
        self.assertTrue(any("does not exist" in e for e in errors))

    def test_invalid_relation_type_is_error(self):
        bad = GOOD.replace('note_type: "source"', '''note_type: "source"
relations:
  - target: "good-note"
    type: "likes"
    reason: "x"''')
        self.write("a.md", bad)
        self.good_index()
        errors, _ = validator.validate(self.tmp)
        self.assertTrue(any("invalid type" in e or "itself" in e for e in errors))
