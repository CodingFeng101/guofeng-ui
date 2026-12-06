---
id: pattern-honeysuckle
name_zh: "忍冬纹"
pinyin: "rěn dōng wén"
name_en: "Honeysuckle ornament"
category: patterns
era: "Historical decorative tradition"
region: "China"
primitives: [pattern, border]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

The museum records the name for a foliage ornament. An implementation can abstract the repeat without claiming a botanical reconstruction.

## Visual specification

- A paired leaf fan connects to a slim curved stem.

## Web implementation

- Seamless SVG repeat uses stem endpoints at equal heights and mirrored leaf fans between them.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for contained borders, small reference swatches or museum captions.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `pattern-peony`.

## Anti-patterns

- Avoid replacing the geometry with a stock realistic flower.

## Taboos & sensitivities

- None known

## References

- [Honeysuckle pattern](https://www.dpm.org.cn/lemmas/241975.html) · Palace Museum · Reference only
- A directly reusable high-resolution image has not been verified for this card.
