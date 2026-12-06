---
id: pattern-brocade-grid
name_zh: "锦纹"
pinyin: "jǐn wén"
name_en: "Brocade-like geometric ground"
category: patterns
era: "Historic textiles"
region: "China"
primitives: [pattern]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

Dense repeats can structure historical textiles. An interface can borrow repeat logic at reduced scale.

## Visual specification

- One small diamond and a contrasting interstitial dot in a two-by-two cell.

## Web implementation

- Use `background-size:24px 24px` for a simple CSS diamond grid, or tile SVG when small strokes need sharper control.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for contained borders, small reference swatches or museum captions.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `textiles-yunjin`.

## Anti-patterns

- Avoid repeating competing colors behind the full page.

## Taboos & sensitivities

- None known

## References

- [Chinese Textiles: An Introduction](https://resources.metmuseum.org/resources/metpublications/pdf/Chinese_Textiles_An_Introduction.pdf) · Metropolitan Museum of Art · Reference only · Illustrated textile examples
