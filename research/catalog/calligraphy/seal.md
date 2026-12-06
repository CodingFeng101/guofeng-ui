---
id: calligraphy-seal
name_zh: "小篆"
pinyin: "xiǎo zhuàn"
name_en: "Small seal script"
category: calligraphy
era: "Qin standardization; modern font"
region: "China"
primitives: [font, icon]
recognizability: 4
implementability: 4
risk: low
tier: 1
verified: true
---

## Meaning

Seal script is a calligraphic category, and the Qin standardized the small-seal form. A modern recreation has its own limits of coverage.

## Visual specification

- Elongated glyph envelope, comparatively even stroke and rounded transitions.

## Web implementation

- Use a curated LXGW Seal glyph in a static label with a modern Chinese reading next to it. Test mapping for the actual Unicode code point.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for editorial headings, annotated specimens or reading controls.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `dynasties-qin-han`.

## Anti-patterns

- Avoid setting navigation in seal glyphs.

## Taboos & sensitivities

- None known

## References

- [Out of Character: Decoding Chinese Calligraphy](https://www.metmuseum.org/exhibitions/listings/2014/out-of-character) · Metropolitan Museum of Art · Reference only · Exhibition images
- [LXGW Seal project](https://github.com/lxgw/LxgwSeal) · LXGW · SIL OFL 1.1 font
