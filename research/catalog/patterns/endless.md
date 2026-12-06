---
id: pattern-endless
name_zh: "盘长"
pinyin: "pán cháng"
name_en: "Endless knot"
category: patterns
era: "Ming textile context"
region: "China"
primitives: [pattern, icon]
recognizability: 4
implementability: 3
risk: high
tier: 3
verified: true
---

## Meaning

The knot belongs to the Buddhist auspicious repertoire. A secular textile motif and devotional emblem can require different treatment.

## Visual specification

- A grid of intersecting ribbons with alternating over-and-under paths.

## Web implementation

- SVG tiles are possible. Show a single attributed icon; mask undersides at crossings so strand order remains readable.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Attributed museum or educational interpretation with a visible provenance label.
- Fusion 长卷 (cháng juǎn), limited to attributed interpretation. Pair with `pattern-brocade-grid`.

## Anti-patterns

- Avoid implying blessing, ranking or certification using the emblem.

## Taboos & sensitivities

- Buddhist emblem. Keep it out of generic decorative controls.

## References

- [Textile with phoenixes, lotuses and Buddhist treasures](https://www.metmuseum.org/art/collection/search/62477) · Metropolitan Museum of Art · Reference text; CC0 for flagged Open Access image · Object image
