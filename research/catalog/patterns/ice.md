---
id: pattern-ice
name_zh: "冰裂纹"
pinyin: "bīng liè wén"
name_en: "Ice-crack lattice"
category: patterns
era: "Historical garden lattice examples"
region: "China"
primitives: [pattern, border]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Lattice uses irregular straight joints to suggest fissures. The useful UI translation is a sparse perimeter rather than a dense field.

## Visual specification

- A network of branching near-straight paths. Place visual weight at only one corner or panel.

## Web implementation

- Wrap a periodic Voronoi sketch across opposite SVG tile edges for seamless reuse, or use a single cropped panel.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for contained borders, small reference swatches or museum captions.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `architecture-jiangnan`.

## Anti-patterns

- Avoid portraying this wooden lattice as a measured ceramic crackle pattern.

## Taboos & sensitivities

- None known

## References

- [The workmanship of wooden windows](https://ylj.suzhou.gov.cn/szsylj/ylys/202404/613a96d3071d489d82e3b0f303e41754.shtml) · Suzhou Gardens Bureau · Reference only · Window photographs
