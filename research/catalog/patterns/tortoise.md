---
id: pattern-tortoise
name_zh: "龟背纹"
pinyin: "guī bèi wén"
name_en: "Tortoiseshell lattice"
category: patterns
era: "Historic lattice family"
region: "China"
primitives: [pattern, border]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: false
---

## Meaning

The geometric abstraction is named for a shell-like structure. The garden source supports the broader lattice tradition.

**Open verification.** Direct object and historical nomenclature need verification.

## Visual specification

- A staggered hexagon grid with straight axes and shared edges.

## Web implementation

- Tile a two-cell SVG unit and snap shared endpoints to avoid seams. CSS conic gradients can give a simple angular equivalent.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for contained borders, small reference swatches or museum captions.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `pattern-ice`.

## Anti-patterns

- Avoid claiming that all hexagonal lattices carry the same meaning.

## Taboos & sensitivities

- None known

## References

- [The workmanship of wooden windows](https://ylj.suzhou.gov.cn/szsylj/ylys/202404/613a96d3071d489d82e3b0f303e41754.shtml) · Suzhou Gardens Bureau · Reference only · Window photographs
