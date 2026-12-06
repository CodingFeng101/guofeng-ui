---
id: pattern-leiwen
name_zh: "雷纹"
pinyin: "léi wén"
name_en: "Thunder fret"
category: patterns
era: "Early bronze ornament"
region: "China"
primitives: [pattern]
recognizability: 4
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

The Palace Museum documents a geometric spiral ornament under this name. It can operate as a ground behind stronger relief motifs.

## Visual specification

- A stepped inward coil near the center of a square cell. Low contrast suits the ground role.

## Web implementation

- Seamless SVG repeat on a 16-unit square; draw from the outside inward, with a gap equal to one stroke.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for contained borders, small reference swatches or museum captions.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `pattern-cloud-thunder`.

## Anti-patterns

- Avoid using a spiral ground as high-contrast body canvas.

## Taboos & sensitivities

- None known

## References

- [Thunder pattern](https://www.dpm.org.cn/lemmas/244088.html) · Palace Museum · Reference only
- [Cloud-and-thunder pattern](https://www.dpm.org.cn/lemmas/241368.html) · Palace Museum · Reference only
- A directly reusable high-resolution image has not been verified for this card.
