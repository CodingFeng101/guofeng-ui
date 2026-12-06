---
id: painting-ink-landscape
name_zh: "水墨山水"
pinyin: "shuǐ mò shān shuǐ"
name_en: "Ink landscape"
category: painting
era: "Historical landscape tradition"
region: "China"
primitives: [layout, pattern]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Ink and graded wash construct relationships between mountains, water and distance. Reserve open paper as a compositional element.

## Visual specification

- A few contour layers differ in density and edge softness.

## Web implementation

- Use three static SVG silhouettes with separate opacity and one clear text surface above them.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for illustrated editorials, museum labels or reading portals.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `painting-texture-wash`.

## Anti-patterns

- Avoid a full-view mist animation competing with headings.

## Taboos & sensitivities

- None known

## References

- [Chinese Painting](https://www.metmuseum.org/it/essays/chinese-painting) · Metropolitan Museum of Art · Reference text; check object rights · Illustrated paintings
- [The Art of Wang Hui](https://resources.metmuseum.org/resources/metpublications/pdf/Landscapes_Clear_and_Radiant_The_Art_of_Wang_Hui_1632_1717.pdf) · Metropolitan Museum of Art · Reference only · Illustrated painting catalogue
