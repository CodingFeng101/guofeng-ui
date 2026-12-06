---
id: textiles-kesi
name_zh: "缂丝"
pinyin: "kè sī"
name_en: "Silk tapestry weaving"
category: textiles
era: "Historical textile practice"
region: "China"
primitives: [pattern, color]
recognizability: 4
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Slit tapestry allows different colored wefts to delimit distinct shapes. The museum record provides an attributed textile example.

## Visual specification

- Define color islands with clean boundaries and a fine horizontal grain.

## Web implementation

- Give each color island its own SVG clip path and apply a static line pattern behind the outline.
- Measure foreground/background contrast and retain a non-color cue for interactive status.

## Usage

- Suitable for maker profiles, craft catalogues or textile studies.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `textiles-yunjin`.

## Anti-patterns

- Avoid describing tapestry as embroidered painting.

## Taboos & sensitivities

- None known

## References

- [Tapestry with quail and bamboo](https://www.metmuseum.org/art/collection/search/73813) · Metropolitan Museum of Art · Reference text; flagged Open Access image CC0 · Object image
- [Chinese Textiles: An Introduction](https://resources.metmuseum.org/resources/metpublications/pdf/Chinese_Textiles_An_Introduction.pdf) · Metropolitan Museum of Art · Reference only · Illustrated textile examples
