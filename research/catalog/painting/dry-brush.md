---
id: painting-dry-brush
name_zh: "飞白与枯笔"
pinyin: "fēi bái yǔ kū bǐ"
name_en: "Flying white and dry brush"
category: painting
era: "Historical brush vocabulary"
region: "China"
primitives: [pattern]
recognizability: 4
implementability: 5
risk: low
tier: 1
verified: false
---

## Meaning

Brush marks can expose the support when ink leaves gaps between hairs. Similar visual marks should be interpreted in their source contexts.

**Open verification.** Terminology and original attribution for individual historical specimens need confirmation.

## Visual specification

- Break one contour into short streaks aligned with the stroke direction.

## Web implementation

- Build an SVG mask with 5–8 narrow parallel gaps inside a single decorative stroke.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for illustrated editorials, museum labels or reading portals.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `crafts-red-black-lacquer`.

## Anti-patterns

- Avoid uniformly applying a distress filter to text.

## Taboos & sensitivities

- None known

## References

- [Chinese Calligraphy](https://www.metmuseum.org/it/essays/chinese-calligraphy) · Metropolitan Museum of Art · Reference text; flagged Open Access images CC0 · Illustrated examples
- [Chinese Painting](https://www.metmuseum.org/it/essays/chinese-painting) · Metropolitan Museum of Art · Reference text; check object rights · Illustrated paintings
