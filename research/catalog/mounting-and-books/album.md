---
id: mounting-and-books-album
name_zh: "册页"
pinyin: "cè yè"
name_en: "Album leaf"
category: mounting-and-books
era: "Historical viewing format"
region: "China"
primitives: [layout, border]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Albums present independent leaves that can form a curated series. Their viewing pace differs from a continuously revealed handscroll.

## Visual specification

- Use alternate image and inscription leaves in a bounded two-page spread.

## Web implementation

- Use CSS grid for paired leaves and render single-column pages below 44rem. Keep DOM order as page order.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `dynasties-song`.

## Anti-patterns

- Avoid forcing illustration and text across a gutter on phones.

## Taboos & sensitivities

- None known

## References

- [Painting Formats in East Asian Art](https://www.metmuseum.org/pt/essays/painting-formats-in-east-asian-art) · Metropolitan Museum of Art · Reference text; check object-specific rights · Illustrated scroll, album, fan and screen examples
- [Care and handling of East Asian paintings on silk and paper](https://resources.metmuseum.org/resources/metpublications/pdf/The_Care_and_Handling_of_Art_Objects_Practices_in_The_Metropolitan_Museum_of_Art_2019.pdf#page=113) · Metropolitan Museum of Art · Reference only · Mounting and storage diagrams
