---
id: mounting-and-books-round-fan
name_zh: "团扇"
pinyin: "tuán shàn"
name_en: "Round fan format"
category: mounting-and-books
era: "Historical display format"
region: "China"
primitives: [border, layout]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Round fan paintings use a curved perimeter to balance their subjects. Fan paintings can be remounted after their functional use.

## Visual specification

- Use one near-circular field with subject alignment offset by the content weight.

## Web implementation

- Clip decorative imagery with `border-radius:50%`; leave accessible text and action controls outside the clip.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `calendar-midautumn`.

## Anti-patterns

- Avoid clipping faces or reading text at the edge.

## Taboos & sensitivities

- None known

## References

- [Painting Formats in East Asian Art](https://www.metmuseum.org/pt/essays/painting-formats-in-east-asian-art) · Metropolitan Museum of Art · Reference text; check object-specific rights · Illustrated scroll, album, fan and screen examples
- [Care and handling of East Asian paintings on silk and paper](https://resources.metmuseum.org/resources/metpublications/pdf/The_Care_and_Handling_of_Art_Objects_Practices_in_The_Metropolitan_Museum_of_Art_2019.pdf#page=113) · Metropolitan Museum of Art · Reference only · Mounting and storage diagrams
