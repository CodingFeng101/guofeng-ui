---
id: myth-and-science-lunar-mansions
name_zh: "二十八宿"
pinyin: "èr shí bā xiù"
name_en: "Twenty-eight lunar mansions"
category: myth-and-science
era: "Historical astronomical system"
region: "China"
primitives: [time, layout, icon]
recognizability: 4
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Lunar mansions divide the sky in historic Chinese observational and calendrical traditions. Their asterism associations need named chart and era context.

## Visual specification

- Organize 28 labeled cells into four groups with a selected-cell highlight.

## Web implementation

- Use a semantic list of buttons controlling SVG highlight state and render captions as text. Avoid 28 equal astronomical sectors unless labeled schematic.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for educational diagrams, annotated atlases or research exhibitions.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `myth-and-science-dunhuang-chart`.

## Anti-patterns

- Avoid mapping users to fixed personality roles from historical stellar categories.

## Taboos & sensitivities

- None known

## References

- [The Dunhuang Chinese Sky](https://idp.bl.uk/wp-content/uploads/2023/09/THE-DUNHUANG-CHINESE-SKY_-A-COMPREHENSIVE-STUDY-OF-THE-OLDEST-KNOWN-STAR-ATLAS.pdf) · Jean-Marc Bonnet-Bidaud, Françoise Praderie and Susan Whitfield / International Dunhuang Programme · Reference only · Chart comparison figures
- [Dunhuang Star Chart manuscript Or.8210/S.3326](https://idp.bl.uk/collection/7861395E5F814419BA05483EAB254832/) · International Dunhuang Programme / British Library · Reference only; verify image-specific terms · Digital folio viewer
