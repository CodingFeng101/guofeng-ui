---
id: pattern-huiwen
name_zh: "回纹"
pinyin: "huí wén"
name_en: "Fret border"
category: patterns
era: "Historical geometric precedents"
region: "China"
primitives: [pattern, border]
recognizability: 5
implementability: 5
risk: low
tier: 2
verified: false
---

## Meaning

Right-angled repeats occur in historic geometric ornament. A modern fret border can be drawn as a continuous stroke.

**Open verification.** Exact first use and attribution of this naming convention unverified.

## Visual specification

- One tile spans 24 by 12 units with matching entry and exit midpoints. Common placement is a narrow rim.

## Web implementation

- Use an SVG `pattern` with a 24-unit offset and 1px stroke. Tile horizontally; create an independent corner tile if framing four sides.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for contained borders, small reference swatches or museum captions.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-woodblock-frame`.

## Anti-patterns

- Avoid Greek-key stock art framed as a reconstruction of a particular artifact.

## Taboos & sensitivities

- None known

## References

- [Thunder pattern](https://www.dpm.org.cn/lemmas/244088.html) · Palace Museum · Reference only
- [White pottery jar with geometric carving](https://www.dpm.org.cn/collection/ceramic/227562.html) · Palace Museum · Reference only · Object photographs
