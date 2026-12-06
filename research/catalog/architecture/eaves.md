---
id: architecture-eaves
name_zh: "瓦当与滴水"
pinyin: "wǎ dāng yǔ dī shuǐ"
name_en: "Eave terminal and drip tiles"
category: architecture
era: "Historical roof construction"
region: "China"
primitives: [border, icon]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

The roof edge uses components with distinct roles and shapes. Their repeated position offers an understandable border rhythm.

## Visual specification

- Use separated circular ends and small tapered drips under an eave line.

## Web implementation

- Repeat an SVG unit horizontally and keep the bar shorter than one content line height.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for travel collections, cultural maps or guided narratives.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `architecture-threshold-sign`.

## Anti-patterns

- Avoid displaying both components as arbitrary circular medallions.

## Taboos & sensitivities

- None known

## References

- [Roof tiles and garden craft](https://lhsr.sh.gov.cn/jnylwh/20210824/7281af645d59499cabde5cb289c7f470.html) · Shanghai Landscaping and City Appearance Bureau · Reference only · Tile illustrations
