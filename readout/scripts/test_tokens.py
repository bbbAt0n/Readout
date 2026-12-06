#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Unit tests for scripts/tokens.py (stdlib only). Run: python scripts/test_tokens.py"""
import importlib.util
import sys
import unittest
from pathlib import Path

sys.dont_write_bytecode = True  # Keep the installable package free of __pycache__.

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("readout_tokens", HERE / "tokens.py")
tokens = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tokens)


def failing_pairs(palette):
    return [(mode, fg, bg, round(ratio, 3)) for mode, colours in palette.items()
            for _, fg, bg, ratio, threshold in tokens.contrast_pairs(mode, colours.__getitem__)
            if ratio < threshold]


class OklchTests(unittest.TestCase):
    def test_white_and_black(self):
        self.assertEqual(tokens.oklch_to_hex(1, 0, 0), "#FFFFFF")
        self.assertEqual(tokens.oklch_to_hex(0, 0, 0), "#000000")

    def test_out_of_gamut_chroma_is_reduced(self):
        value = tokens.oklch_to_hex(0.9, 0.5, 145)
        self.assertRegex(value, r"^#[0-9A-F]{6}$")


class GeneratorTests(unittest.TestCase):
    def test_paper_defaults_are_cool_and_pass(self):
        palette = tokens.generate_palette({"family": "paper"})
        self.assertEqual(set(palette), {"light", "dark"})
        self.assertEqual(failing_pairs(palette), [])
        r, g, b = (int(palette["light"]["canvas"][i:i + 2], 16) for i in (1, 3, 5))
        self.assertGreaterEqual(b, r, "default paper ground must not be warm")

    def test_paper_hues_tints_and_signals_pass(self):
        for hue in range(0, 360, 30):
            for tint in (0, 0.004, 0.012, 0.03):
                for signal in (None, 25, 145, 250):
                    palette = tokens.generate_palette({"family": "paper", "hue": hue, "tint": tint, "signalHue": signal})
                    self.assertEqual(failing_pairs(palette), [], (hue, tint, signal))

    def test_phosphor_hues_pass(self):
        for hue in (0, 25, 60, 85, 110, 145, 200, 250, 300):
            palette = tokens.generate_palette({"family": "phosphor", "hue": hue})
            self.assertEqual(set(palette), {"dark"})
            self.assertEqual(failing_pairs(palette), [], hue)

    def test_poster_hues_pass(self):
        for hue in (30, 60, 115, 145, 200, 300):
            palette = tokens.generate_palette({"family": "poster", "hue": hue})
            self.assertEqual(set(palette), {"light"})
            self.assertEqual(failing_pairs(palette), [], hue)

    def test_output_has_exactly_the_validated_roles(self):
        palette = tokens.generate_palette({"family": "phosphor", "hue": 145})
        self.assertEqual(tuple(palette["dark"]), tokens.ROLES)

    def test_rejects_unknown_family_and_saturated_paper(self):
        with self.assertRaises(ValueError):
            tokens.generate_palette({"family": "neon"})
        with self.assertRaises(ValueError):
            tokens.generate_palette({"family": "paper", "tint": 0.2})

    def test_css_block(self):
        css = tokens.palette_css(tokens.generate_palette({"family": "phosphor", "hue": 145}), "ops-green")
        self.assertIn('[data-palette="ops-green"][data-theme="dark"]', css)
        self.assertIn("--readout-color-canvas:", css)
        with self.assertRaises(ValueError):
            tokens.palette_css({}, "Bad Name")


class ShippedTokenTests(unittest.TestCase):
    def test_core_pair_passes_contrast(self):
        for mode in ("light", "dark"):
            loaded = tokens.load(mode)
            get = lambda role: tokens.resolve(loaded, "semantic.color." + role)
            for _, fg, bg, ratio, threshold in tokens.contrast_pairs(mode, get):
                self.assertGreaterEqual(ratio, threshold, (mode, fg, bg))

    def test_generated_css_is_current(self):
        self.assertEqual((tokens.ROOT / "tokens" / "generated.css").read_text(encoding="utf-8"), tokens.build_css())


if __name__ == "__main__":
    unittest.main()
