---
id: pattern-fangsheng
name_zh: "方胜"
pinyin: "fāng shèng"
name_en: "Double lozenge"
category: patterns
era: "Museum-documented historical examples"
region: "China"
primitives: [pattern, border, icon]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

The Palace Museum records a paired lozenge form. Shape overlap can suggest a connector or linked ornament in a contemporary design.

## Visual specification

- Two overlapping 45° diamonds, one shared middle zone, clean external endpoints.

## Web implementation

- Create a small SVG separator. For a seamless strip, center the pair in each tile and keep the outer arms short of its edges.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for contained borders, small reference swatches or museum captions.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `pattern-brocade-grid`.

## Anti-patterns

- Avoid assigning a universal blessing to isolated geometric diamonds.

## Taboos & sensitivities

- None known

## References

- [Double lozenge](https://www.dpm.org.cn/lemmas/241568.html) · Palace Museum · Reference only
- A directly reusable high-resolution image has not been verified for this card.
