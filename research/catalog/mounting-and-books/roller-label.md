---
id: mounting-and-books-roller-label
name_zh: "轴头与签条"
pinyin: "zhóu tóu yǔ qiān tiáo"
name_en: "Roller ends and title strip"
category: mounting-and-books
era: "Historical scroll format"
region: "China"
primitives: [icon, copy, border]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: false
---

## Meaning

Roller ends belong to the structure of mounted scrolls. A separately legible title label identifies the stored or mounted work.

**Open verification.** Placement of the specific title strip needs an object-specific source.

## Visual specification

- Separate short rounded axle caps from a narrow flat text strip.

## Web implementation

- Build an inert two-ended CSS roller edge plus a live title label with a wrap-safe max width.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-woodblock-frame`.

## Anti-patterns

- Avoid using the title strip as an unlabeled interaction.

## Taboos & sensitivities

- None known

## References

- [Care and handling of East Asian paintings on silk and paper](https://resources.metmuseum.org/resources/metpublications/pdf/The_Care_and_Handling_of_Art_Objects_Practices_in_The_Metropolitan_Museum_of_Art_2019.pdf#page=113) · Metropolitan Museum of Art · Reference only · Mounting and storage diagrams
- [Chinese Handscrolls](https://www.metmuseum.org/es/essays/chinese-handscrolls) · Metropolitan Museum of Art · Reference text; check object-specific rights · Illustrated handscroll examples
