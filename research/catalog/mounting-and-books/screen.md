---
id: mounting-and-books-screen
name_zh: "屏风"
pinyin: "píng fēng"
name_en: "Folding screen"
category: mounting-and-books
era: "Historical display and furnishing"
region: "China"
primitives: [layout, border]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

Screens separate space and place visual material across panels. A work may span seams or treat each panel independently.

## Visual specification

- Place three to six equal panels on a common baseline with clear seams.

## Web implementation

- Use one labeled grid per panel with `repeat(auto-fit,minmax(12rem,1fr))`. Disable graphic seams inside text.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-couplet-mount`.

## Anti-patterns

- Avoid burying actions under decorative dividers.

## Taboos & sensitivities

- None known

## References

- [Painting Formats in East Asian Art](https://www.metmuseum.org/pt/essays/painting-formats-in-east-asian-art) · Metropolitan Museum of Art · Reference text; check object-specific rights · Illustrated scroll, album, fan and screen examples
- [Care and handling of East Asian paintings on silk and paper](https://resources.metmuseum.org/resources/metpublications/pdf/The_Care_and_Handling_of_Art_Objects_Practices_in_The_Metropolitan_Museum_of_Art_2019.pdf#page=113) · Metropolitan Museum of Art · Reference only · Mounting and storage diagrams
