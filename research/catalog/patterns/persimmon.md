---
id: pattern-persimmon
name_zh: "柿蒂纹"
pinyin: "shì dì wén"
name_en: "Persimmon-calyx motif"
category: patterns
era: "Historical examples pending"
region: "China"
primitives: [pattern, icon]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

The Palace Museum article compares a tomb specimen with an example in the Building Standards. A four-lobed calyx abstraction captures the shape without reproducing the archaeological drawing.

## Visual specification

- Set four pointed lobes around a central circle with 90° spacing.

## Web implementation

- Draw one SVG path, rotate it three times, and tile the unit with sufficient gutters.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for contained borders, small reference swatches or museum captions.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `pattern-window-grid`.

## Anti-patterns

- Avoid using a precise historical label on unverified objects.

## Taboos & sensitivities

- None known

## References

- [Calyx ornament and Building Standards comparison](https://www.dpm.org.cn/Uploads/File/2024/05/20/u664ae510ec148.pdf#page=4) · Palace Museum Journal · Reference only · Figure 2 comparative drawings
- [Chinese Textiles: An Introduction](https://resources.metmuseum.org/resources/metpublications/pdf/Chinese_Textiles_An_Introduction.pdf) · Metropolitan Museum of Art · Reference only · Illustrated textile examples
