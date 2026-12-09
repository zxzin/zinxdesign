#!/usr/bin/env python3
"""Run static checks on Zinx web surfaces and presentation copy. Review palette and geometry in the rendered design."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Iterable

SUPPORTED_EXTENSIONS = {
    ".html",
    ".htm",
    ".css",
    ".scss",
    ".sass",
    ".less",
    ".js",
    ".jsx",
    ".ts",
    ".tsx",
    ".vue",
    ".svelte",
}
STYLE_EXTENSIONS = {".css", ".scss", ".sass", ".less"}
COPY_EXTENSIONS = {".html", ".htm", ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte"}
STYLE_SIGNAL = re.compile(
    r"backdrop-filter|box-shadow|border-radius|border-(?:top|right|bottom|left)|"
    r"@keyframes|prefers-reduced-motion|(?:linear|radial|conic)-gradient\s*\(|"
    r"styled\.|css\s*`",
    re.IGNORECASE,
)
MARKUP_STYLE = re.compile(r"<style(?:\s|>)|<[\w:-]+\b[^<>]*?\sstyle\s*=", re.IGNORECASE)


def count(pattern: str, text: str) -> int:
    return len(re.findall(pattern, text, flags=re.IGNORECASE | re.MULTILINE))


def visible_text(text: str) -> str:
    text = re.sub(r"<script\b[\s\S]*?</script>", " ", text, flags=re.IGNORECASE)
    text = re.sub(r"<style\b[\s\S]*?</style>", " ", text, flags=re.IGNORECASE)
    text = re.sub(r"<!--[\s\S]*?-->", " ", text)
    return re.sub(r"<[^>]+>", " ", text)


def is_style_bearing(path: Path, text: str) -> bool:
    suffix = path.suffix.lower()
    if suffix in {".html", ".htm", ".vue", ".svelte"} and MARKUP_STYLE.search(text):
        return True
    return suffix in STYLE_EXTENSIONS or bool(STYLE_SIGNAL.search(text))


def is_copy_bearing(path: Path) -> bool:
    return path.suffix.lower() in COPY_EXTENSIONS


def source_result(path: Path) -> dict:
    return {
        "file": str(path),
        "errors": [],
        "warnings": [],
        "signals": {},
    }


def analyze_source(
    path: Path,
    *,
    strict: bool,
    company: bool,
    report_copy: bool,
    external_copy: bool,
    voice: str,
) -> tuple[dict, str, bool]:
    result = source_result(path)
    if not path.is_file():
        result["errors"].append("file-not-found")
        return result, "", False

    text = path.read_text(encoding="utf-8", errors="replace")
    suffix = path.suffix.lower()
    if suffix not in SUPPORTED_EXTENSIONS:
        result["warnings"].append("unsupported-static-format")
        return result, text, False

    style_bearing = is_style_bearing(path, text)
    copy_bearing = is_copy_bearing(path)
    partial_edge_accents = (
        count(
            r"border-(?:top|right|bottom|left)(?:-width)?\s*:\s*"
            r"(?:[2-9](?:\.\d+)?|[1-9]\d+(?:\.\d+)?)px"
            r"(?:\s+(?:solid|dashed|double)\b)?",
            text,
        )
        if style_bearing
        else 0
    )
    thick_borders = (
        count(r"border(?:-[a-z]+)?\s*:\s*(?:[3-9]|[1-9]\d+)px\s+solid", text)
        if style_bearing
        else 0
    )

    body_text = visible_text(text) if copy_bearing else ""
    banned_copy = count(
        r"不是.{0,28}(?:而是|是)|真正的问题|换句话说|值得注意的是|不难发现|接住",
        body_text,
    )
    engineering_meta = count(
        r"(?:本|该|这一)页(?:将|用|采用|通过|展示|说明|用于)|"
        r"以(?:时间线|流程|结构图|思维导图)(?:展开|呈现)|"
        r"(?:这一|下面|以下)(?:部分|区域)(?:将|用于|展示|说明)|"
        r"此处(?:插入|放置|展示|配图)|(?:图片|视频|截图)(?:插入位|占位)|"
        r"(?:设计|工程|内部|页面|排版|讲解|视觉|动效|开发)说明|"
        r"待补(?:充)?|\bTODO\b|\bTBD\b",
        body_text,
    )
    first_person = count(
        r"我们的|我们|我方|本人|"
        r"我(?:在|把|将|会|曾|认为|发现|看到|接触|负责|理解|判断|希望|"
        r"想|做|先|再|从|对|跟|和|也|还|更|最终|后来|当时)",
        body_text,
    )
    vague_human = count(r"让人(?!的)|令人(?:感到|觉得|看到|意识到)", body_text)
    generic_report_copy = count(
        r"进一步提升(?:了)?|深化(?:了)?(?:对.{0,24})?(?:认识|理解)|"
        r"全面赋能|持续赋能|不断优化|有效促进(?:了)?|"
        r"(?:提供|形成)(?:了)?有力支撑|发挥(?:了)?重要作用|"
        r"积累(?:了)?宝贵经验|获得(?:了)?深刻认识|取得(?:了)?显著成效",
        body_text,
    )
    internal_production_note = count(
        r"(?:这里|此处)(?:可以|需要|建议|先|再|暂时)?"
        r"(?:放|插入|展示|说明|补充|调整|删除|保留)|"
        r"(?:后续|之后)(?:可以|需要|再)(?:在)?(?:这里|本页|该页)?"
        r"(?:放|插入|补充|调整|删除|说明)|"
        r"(?:汇报|讲解|演示)时(?:可以|需要|记得|注意|说明)|"
        r"(?:方便|便于)(?:讲解|展示|说明|后续修改)|"
        r"(?:仅供|供)(?:内部|后续)(?:使用|参考|修改)|"
        r"(?:本页|该页|这一页)(?:内容)?(?:供|给)(?:内部|讲解|汇报)|"
        r"(?:本地|临时)文件路径|版本查询参数|截图槽位|截图插入位",
        body_text,
    )

    result["signals"] = {
        "style_bearing": style_bearing,
        "copy_bearing": copy_bearing,
        "thick_border_count": thick_borders,
        "partial_edge_accent_count": partial_edge_accents,
        "banned_copy_count": banned_copy,
        "engineering_meta_count": engineering_meta,
        "first_person_count": first_person,
        "vague_human_count": vague_human,
        "generic_report_copy_count": generic_report_copy,
        "internal_production_note_count": internal_production_note,
    }

    if thick_borders:
        result["warnings"].append(f"thick-solid-borders:{thick_borders}")
    if partial_edge_accents:
        result["warnings"].append(
            f"directional-border-review-candidates:{partial_edge_accents}"
        )
    if banned_copy:
        result["warnings"].append(f"template-copy-patterns:{banned_copy}")

    if report_copy and copy_bearing:
        if engineering_meta:
            result["errors"].append(f"visible-engineering-meta-copy:{engineering_meta}")
        if first_person and voice == "auto":
            result["warnings"].append(f"first-person-copy-review:{first_person}")
        if first_person and voice in {"third", "neutral"}:
            result["warnings"].append(
                f"voice-mismatch-first-person:{voice}:{first_person}"
            )
        if vague_human:
            result["warnings"].append(f"vague-human-subjects:{vague_human}")
        if generic_report_copy:
            result["warnings"].append(f"generic-report-copy:{generic_report_copy}")

    if external_copy and copy_bearing and internal_production_note:
        result["errors"].append(
            f"visible-internal-production-note:{internal_production_note}"
        )

    if company and copy_bearing and re.search(r"\b(?:ZINX|ZX)\b", body_text, re.I):
        result["warnings"].append("visible-zinx-signature-in-client-work")

    if strict and suffix in {".jsx", ".tsx", ".js", ".ts"} and not style_bearing:
        result["warnings"].append("non-style-layer-skipped-by-strict-visual-gate")

    return result, text, style_bearing


def aggregate_style(paths_and_text: Iterable[tuple[Path, str]]) -> tuple[str, list[str]]:
    items = list(paths_and_text)
    return "\n".join(text for _, text in items), [str(path) for path, _ in items]


def analyze_project_style(
    paths_and_text: Iterable[tuple[Path, str]],
    *,
    strict: bool,
    presentation: bool,
    legacy_color_glass: bool = False,
) -> dict:
    text, style_files = aggregate_style(paths_and_text)
    project = {
        "scope": "aggregate-style",
        "files": style_files,
        "errors": [],
        "warnings": [],
        "signals": {},
    }

    glass = bool(
        re.search(
            r"backdrop-filter|UIVisualEffectView|\.thinMaterial|\.regularMaterial",
            text,
            re.IGNORECASE,
        )
    )
    glass_rim = bool(
        re.search(
            r"(?:box-shadow|--[\w-]*(?:rim|glass(?:-shadow|-edge)?)[\w-]*)"
            r"\s*:[^;]*(?:inset\s+(?:0\s+1px|1px\s+0))",
            text,
            re.IGNORECASE | re.DOTALL,
        )
    )
    mac_radius = count(
        r"(?:border-radius|--[\w-]*radius[\w-]*)\s*:\s*(?:1[2-9]|2[0-4])px",
        text,
    )
    particle_named = bool(
        re.search(
            r"(?:id|class)\s*=\s*[\"'][^\"']*particle|"
            r"particle(?:Field|Canvas|Context|Palette)",
            text,
            re.IGNORECASE,
        )
    )
    ambient_particle_background = particle_named and bool(
        re.search(
            r"requestAnimationFrame|animateParticle|particle.*(?:drift|float|flow)",
            text,
            re.IGNORECASE | re.DOTALL,
        )
    )
    motion = bool(
        re.search(
            r"requestAnimationFrame|gsap\.|@keyframes|\banimation\s*:|"
            r"\btransition\s*:",
            text,
            re.IGNORECASE,
        )
    )
    reduced_motion = "prefers-reduced-motion" in text
    gradients = count(r"(?:linear|radial|conic)-gradient\s*\(", text)

    project["signals"] = {
        "style_file_count": len(style_files),
        "glass": glass,
        "glass_rim": glass_rim,
        "mac_radius_count": mac_radius,
        "ambient_particle_background": ambient_particle_background,
        "motion": motion,
        "reduced_motion": reduced_motion,
        "gradient_count": gradients,
    }

    if strict and not style_files:
        project["errors"].append("no-style-bearing-inputs")
    if legacy_color_glass and style_files:
        if not glass:
            project["errors"].append("missing-liquid-glass-signal")
        if not glass_rim:
            project["errors"].append("missing-refractive-glass-rim")
        if presentation and not mac_radius:
            project["errors"].append("missing-macos-radius-hierarchy")
    if strict and presentation and ambient_particle_background:
        project["errors"].append("ambient-floating-particle-background-detected")
    if motion and not reduced_motion:
        project["errors"].append("missing-reduced-motion")
    if strict and gradients:
        project["warnings"].append(f"gradient-functions:{gradients}")

    return project


def audit_files(
    paths: list[Path],
    *,
    strict: bool = False,
    presentation: bool = False,
    company: bool = False,
    report_copy: bool = False,
    external_copy: bool = False,
    voice: str = "auto",
    legacy_color_glass: bool = False,
) -> dict:
    strict = strict or legacy_color_glass
    results = []
    style_sources: list[tuple[Path, str]] = []

    for path in paths:
        result, text, style_bearing = analyze_source(
            path,
            strict=strict,
            company=company,
            report_copy=report_copy or external_copy,
            external_copy=external_copy,
            voice=voice,
        )
        results.append(result)
        if style_bearing:
            style_sources.append((path, text))

    project = analyze_project_style(
        style_sources,
        strict=strict,
        presentation=presentation,
        legacy_color_glass=legacy_color_glass,
    )
    ok = not project["errors"] and all(not item["errors"] for item in results)
    return {"ok": ok, "project": project, "results": results}


def audit(
    path: Path,
    strict: bool,
    presentation: bool,
    company: bool,
    report_copy: bool = False,
    external_copy: bool = False,
    voice: str = "auto",
    *,
    legacy_color_glass: bool = False,
) -> dict:
    """Backward-compatible single-file audit with aggregate errors attached."""

    payload = audit_files(
        [path],
        strict=strict,
        presentation=presentation,
        company=company,
        report_copy=report_copy,
        external_copy=external_copy,
        voice=voice,
        legacy_color_glass=legacy_color_glass,
    )
    result = payload["results"][0]
    result["errors"] = [*payload["project"]["errors"], *result["errors"]]
    result["warnings"] = [*payload["project"]["warnings"], *result["warnings"]]
    result["signals"]["project"] = payload["project"]["signals"]
    return result


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("files", nargs="+", type=Path)
    parser.add_argument("--strict", action="store_true", help="Apply shared strict static checks")
    parser.add_argument(
        "--legacy-color-glass",
        action="store_true",
        help="Apply strict checks plus the historical Color glass, rim and presentation-radius checks",
    )
    parser.add_argument("--presentation", action="store_true")
    parser.add_argument("--company", action="store_true")
    parser.add_argument("--report-copy", action="store_true")
    parser.add_argument("--external-copy", action="store_true")
    parser.add_argument(
        "--voice",
        choices=("auto", "first", "third", "neutral"),
        default="auto",
        help="Expected visible-copy voice for report-copy review",
    )
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()

    payload = audit_files(
        args.files,
        strict=args.strict,
        presentation=args.presentation,
        company=args.company,
        report_copy=args.report_copy,
        external_copy=args.external_copy,
        voice=args.voice,
        legacy_color_glass=args.legacy_color_glass,
    )

    if args.json:
        print(json.dumps(payload, ensure_ascii=False, indent=2))
    else:
        project = payload["project"]
        project_state = "PASS" if not project["errors"] else "FAIL"
        print(f"{project_state} <aggregate-style>")
        for error in project["errors"]:
            print(f"  error: {error}")
        for warning in project["warnings"]:
            print(f"  warning: {warning}")
        for item in payload["results"]:
            state = "PASS" if not item["errors"] else "FAIL"
            print(f"{state} {item['file']}")
            for error in item["errors"]:
                print(f"  error: {error}")
            for warning in item["warnings"]:
                print(f"  warning: {warning}")

    return 0 if payload["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
