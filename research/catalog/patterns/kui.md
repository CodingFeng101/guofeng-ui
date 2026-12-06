---
id: pattern-kui
name_zh: "夔龙与夔凤"
pinyin: "kuí lóng yǔ kuí fèng"
name_en: "Kui dragon and related bird variants"
category: patterns
era: "Historic bronze and court decoration"
region: "China"
primitives: [pattern, icon]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: false
---

## Meaning

The Palace Museum records Kui-dragon naming in a Qing robe. Side-profile forms give an alternative to a frontal animal mask.

**Open verification.** A direct record and consistent definition for 夔凤 (kuí fèng) remain pending.

## Visual specification

- A side-facing curled body around a distinct head and a narrow tail.

## Web implementation

- Place mirror-image side profiles in alternate SVG tiles. Keep seams empty and label the source category separately.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for contained borders, small reference swatches or museum captions.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `pattern-window-grid`.

## Anti-patterns

- Avoid assigning the Qing dragon label to every early bird-shaped pattern.

## Taboos & sensitivities

- None known

## References

- [Dark-blue eight roundels Kui-dragon robe](https://www.dpm.org.cn/collection/embroider/229546.html) · Palace Museum · Reference only · Textile photographs
- [The written dragon and bronze dragon motifs](https://www.dpm.org.cn/explode/others/262460.html) · Palace Museum · Reference only · Comparative images
