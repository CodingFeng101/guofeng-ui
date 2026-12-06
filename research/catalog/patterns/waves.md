---
id: pattern-waves
name_zh: "水纹"
pinyin: "shuǐ wén"
name_en: "Wave rhythm"
category: patterns
era: "Qing court example"
region: "China"
primitives: [pattern, border, motion]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

Wave forms can create an ordered ground for other motifs. Their banded structure directs the eye along a hem or base.

## Visual specification

- Repeated rounded crests on even spacing, with a second thinner parallel contour.

## Web implementation

- SVG tile repeats on x; with CSS use a pair of mirrored radial gradients. Animate only one small specimen, with reduced-motion fallback.
- Honor `prefers-reduced-motion` and keep all actions and states available without animation.

## Usage

- Suitable for contained borders, small reference swatches or museum captions.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `pattern-waves-and-precipices`.

## Anti-patterns

- Avoid using continually moving waves under body copy.

## Taboos & sensitivities

- None known

## References

- [Court robe with dragons and cosmological motifs](https://www.metmuseum.org/art/collection/search/65227) · Metropolitan Museum of Art · Reference text; CC0 for flagged Open Access image · Object image
