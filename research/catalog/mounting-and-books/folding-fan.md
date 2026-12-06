---
id: mounting-and-books-folding-fan
name_zh: "折扇"
pinyin: "zhé shàn"
name_en: "Folding fan format"
category: mounting-and-books
era: "Historical display format"
region: "China"
primitives: [layout, border, motion]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

The opening form of a folding fan creates a broad arc above a narrower root. Inscriptions may be devised to fit that format.

## Visual specification

- Use a shallow annular sector and sparse ribs that converge below the field.

## Web implementation

- Set an SVG clip path for artwork only; map detail cards to angular slots around a centered hero.
- Honor `prefers-reduced-motion` and keep all actions and states available without animation.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-mirror-core`.

## Anti-patterns

- Avoid presenting every action as a fan animation.

## Taboos & sensitivities

- None known

## References

- [Painting Formats in East Asian Art](https://www.metmuseum.org/pt/essays/painting-formats-in-east-asian-art) · Metropolitan Museum of Art · Reference text; check object-specific rights · Illustrated scroll, album, fan and screen examples
- [Care and handling of East Asian paintings on silk and paper](https://resources.metmuseum.org/resources/metpublications/pdf/The_Care_and_Handling_of_Art_Objects_Practices_in_The_Metropolitan_Museum_of_Art_2019.pdf#page=113) · Metropolitan Museum of Art · Reference only · Mounting and storage diagrams
