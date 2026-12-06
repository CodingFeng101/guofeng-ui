---
id: painting-outline-figures
name_zh: "白描"
pinyin: "bái miáo"
name_en: "Plain-line figures"
category: painting
era: "Historical painting technique"
region: "China"
primitives: [pattern, icon]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

Line can carry figure structure and garment movement. The web translation is an original contour study with no required fill.

## Visual specification

- Curve along gesture and vary negative space between drapery lines.

## Web implementation

- Draw reusable open SVG paths with rounded joins and check silhouette legibility at 48px.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for illustrated editorials, museum labels or reading portals.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `painting-ladies-scholars`.

## Anti-patterns

- Avoid tracing proprietary illustrations of historical works.

## Taboos & sensitivities

- None known

## References

- [Chinese Painting](https://www.metmuseum.org/it/essays/chinese-painting) · Metropolitan Museum of Art · Reference text; check object rights · Illustrated paintings
- [Mastering the Art of Chinese Painting](https://www.metmuseum.org/exhibitions/listings/2010/xie-zhiliu) · Metropolitan Museum of Art · Reference only · Attributed paintings and seals
