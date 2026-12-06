---
id: calligraphy-punctuation
name_zh: "标点"
pinyin: "biāo diǎn"
name_en: "Chinese punctuation"
category: calligraphy
era: "Modern conventions"
region: "Mainland China and Taiwan"
primitives: [font, layout]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

Chinese punctuation has locale-specific placement and line-breaking requirements. Vertical and horizontal placement can differ.

## Visual specification

- Fullwidth marks need suitable space at the ends of columns and lines.

## Web implementation

- Use Unicode punctuation, set `lang`, and test `line-break: strict` with quotes, brackets and vertical headlines.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for editorial headings, annotated specimens or reading controls.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `calligraphy-vertical`.

## Anti-patterns

- Avoid hand-positioning punctuation using images.

## Taboos & sensitivities

- None known

## References

- [Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/) · W3C Chinese Layout Task Force · W3C document licence
- A directly reusable high-resolution image has not been verified for this card.
