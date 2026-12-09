#!/usr/bin/env python3
"""Regression tests for the ZinxDesign static validator."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

SCRIPT_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPT_DIR))

import zinx_validate as validator  # noqa: E402


class ZinxValidateTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp = TemporaryDirectory()
        self.root = Path(self.temp.name)

    def tearDown(self) -> None:
        self.temp.cleanup()

    def write(self, name: str, text: str) -> Path:
        path = self.root / name
        path.write_text(text, encoding="utf-8")
        return path

    def test_flat_color_deck_and_opt_in_glass_cli(self) -> None:
        page = self.write(
            "deck.html",
            """<style>
body { background: white; color: #131318 }
article { background: #ffd840; border-radius: clamp(28px, 3vw, 48px) }
h1 { color: #2923af }
</style>
<main><article><h1>放映时间</h1><p>周六下午四点</p></article></main>""",
        )
        args = [
            sys.executable, str(SCRIPT_DIR / "zinx_validate.py"), "--json", "--presentation",
        ]
        flat = subprocess.run(
            [*args, "--strict", str(page)], capture_output=True, text=True,
        )
        self.assertEqual(flat.returncode, 0, flat.stdout + flat.stderr)
        self.assertTrue(json.loads(flat.stdout)["ok"])

        glass = subprocess.run(
            [*args, "--legacy-color-glass", str(page)], capture_output=True, text=True,
        )
        self.assertEqual(glass.returncode, 1, glass.stdout + glass.stderr)
        self.assertCountEqual(
            json.loads(glass.stdout)["project"]["errors"],
            [
                "missing-liquid-glass-signal",
                "missing-refractive-glass-rim",
                "missing-macos-radius-hierarchy",
            ],
        )

    def test_flat_styles_in_markup_are_style_inputs(self) -> None:
        for name, markup in (
            (
                "embedded.html",
                "<style>main {background: gold; clip-path: inset(0 round 3rem)}</style>"
                "<main>展映</main>",
            ),
            (
                "inline.html",
                '<main style="background: gold; clip-path: inset(0 round 3rem)">展映</main>',
            ),
        ):
            with self.subTest(name=name):
                page = self.write(name, markup)
                payload = validator.audit_files([page], strict=True, presentation=True)
                self.assertTrue(payload["ok"], payload)
                self.assertEqual(payload["project"]["files"], [str(page)])

    def test_css_variable_material_tokens_pass(self) -> None:
        style = self.write(
            "tokens.css",
            """:root {
  --radius-shell: 20px;
  --glass-rim: inset 0 1px rgba(255,255,255,.7);
}
.shell {
  backdrop-filter: blur(18px);
  box-shadow: var(--glass-rim);
  border-radius: var(--radius-shell);
}
""",
        )
        payload = validator.audit_files([style], legacy_color_glass=True, presentation=True)
        self.assertTrue(payload["ok"], payload)

    def test_reduced_motion_is_aggregated_across_files(self) -> None:
        motion = self.write(
            "motion.css",
            ".card { transition: transform .2s ease; }",
        )
        accessibility = self.write(
            "accessibility.css",
            "@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }",
        )
        payload = validator.audit_files(
            [motion, accessibility], strict=True, presentation=True
        )
        self.assertTrue(payload["ok"], payload)
        unprotected = validator.audit_files([motion], strict=True, presentation=True)
        self.assertIn("missing-reduced-motion", unprotected["project"]["errors"])

    def test_non_style_tsx_reports_scope_error(self) -> None:
        component = self.write(
            "Card.tsx",
            'export function Card(){ return <section className="glass-shell">内容</section> }',
        )
        payload = validator.audit_files([component], strict=True)
        self.assertIn("no-style-bearing-inputs", payload["project"]["errors"])
        self.assertIn(
            "non-style-layer-skipped-by-strict-visual-gate",
            payload["results"][0]["warnings"],
        )

    def test_explicit_first_person_voice_suppresses_review_warning(self) -> None:
        page = self.write(
            "page.html",
            "<main>我在中煤项目现场确认了报告导出的范围。</main>",
        )
        payload = validator.audit_files(
            [page], report_copy=True, voice="first"
        )
        warnings = payload["results"][0]["warnings"]
        self.assertFalse(any("first-person" in item for item in warnings), payload)

    def test_third_person_voice_reports_first_person_mismatch(self) -> None:
        page = self.write(
            "page.html",
            "<main>我在中煤项目现场确认了报告导出的范围。</main>",
        )
        payload = validator.audit_files(
            [page], report_copy=True, voice="third"
        )
        warnings = payload["results"][0]["warnings"]
        self.assertTrue(
            any(item.startswith("voice-mismatch-first-person:third") for item in warnings),
            payload,
        )

    def test_external_copy_rejects_internal_production_note(self) -> None:
        page = self.write("page.html", "<main>这里放截图，汇报时说明。</main>")
        payload = validator.audit_files([page], external_copy=True)
        errors = payload["results"][0]["errors"]
        self.assertTrue(
            any(item.startswith("visible-internal-production-note:") for item in errors),
            payload,
        )

    def test_directional_border_is_review_warning(self) -> None:
        style = self.write(
            "timeline.css",
            ".timeline { border-left: 4px solid red; }",
        )
        payload = validator.audit_files([style], strict=True, presentation=True)
        self.assertTrue(payload["ok"], payload)
        warnings = payload["results"][0]["warnings"]
        self.assertIn("directional-border-review-candidates:1", warnings)

    def test_single_file_api_keeps_aggregate_errors(self) -> None:
        style = self.write(
            "oversized.css",
            ".shell { backdrop-filter: blur(18px); "
            "box-shadow: inset 0 1px #fff; border-radius: 26px; }",
        )
        result = validator.audit(style, True, True, False, legacy_color_glass=True)
        self.assertIn("missing-macos-radius-hierarchy", result["errors"])


if __name__ == "__main__":
    unittest.main()
