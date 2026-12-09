#!/usr/bin/env python3
from __future__ import annotations

import importlib.util
import unittest
from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.util import Inches


MODULE_PATH = Path(__file__).with_name("pptx_audit.py")
SPEC = importlib.util.spec_from_file_location("pptx_audit", MODULE_PATH)
assert SPEC and SPEC.loader
AUDIT = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(AUDIT)


def blank_deck() -> tuple[Presentation, object]:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    return prs, slide


def add_card(slide, shape_type: MSO_SHAPE) -> object:
    card = slide.shapes.add_shape(
        shape_type,
        Inches(1.0),
        Inches(1.0),
        Inches(4.0),
        Inches(2.0),
    )
    card.text = "Evidence summary"
    card.fill.solid()
    card.fill.fore_color.rgb = RGBColor(240, 244, 248)
    return card


class PptxDesignDisciplineTests(unittest.TestCase):
    def test_rounded_content_container_passes(self) -> None:
        prs, slide = blank_deck()
        add_card(slide, MSO_SHAPE.ROUNDED_RECTANGLE)
        AUDIT.check_edge_and_corner_discipline(
            prs,
            allow_sharp_containers=False,
            allow_single_edge_color=False,
        )

    def test_sharp_content_container_is_rejected(self) -> None:
        prs, slide = blank_deck()
        add_card(slide, MSO_SHAPE.RECTANGLE)
        with self.assertRaisesRegex(SystemExit, "sharp rectangular content container"):
            AUDIT.check_edge_and_corner_discipline(
                prs,
                allow_sharp_containers=False,
                allow_single_edge_color=False,
            )

    def test_attached_single_edge_color_is_rejected(self) -> None:
        prs, slide = blank_deck()
        add_card(slide, MSO_SHAPE.ROUNDED_RECTANGLE)
        rail = slide.shapes.add_shape(
            MSO_SHAPE.RECTANGLE,
            Inches(1.0),
            Inches(1.0),
            Inches(0.12),
            Inches(2.0),
        )
        rail.fill.solid()
        rail.fill.fore_color.rgb = RGBColor(231, 55, 47)
        with self.assertRaisesRegex(SystemExit, "single-edge colored border/rail"):
            AUDIT.check_edge_and_corner_discipline(
                prs,
                allow_sharp_containers=False,
                allow_single_edge_color=False,
            )

    def test_template_overrides_are_explicit(self) -> None:
        prs, slide = blank_deck()
        add_card(slide, MSO_SHAPE.RECTANGLE)
        rail = slide.shapes.add_shape(
            MSO_SHAPE.RECTANGLE,
            Inches(0.0),
            Inches(0.0),
            Inches(6.0),
            Inches(0.12),
        )
        rail.fill.solid()
        rail.fill.fore_color.rgb = RGBColor(36, 119, 255)
        AUDIT.check_edge_and_corner_discipline(
            prs,
            allow_sharp_containers=True,
            allow_single_edge_color=True,
        )


if __name__ == "__main__":
    unittest.main()
