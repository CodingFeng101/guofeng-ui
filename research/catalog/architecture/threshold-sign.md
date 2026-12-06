---
id: architecture-threshold-sign
name_zh: "窗棂、门环、匾额、楹联与牌坊"
pinyin: "chuāng líng, mén huán, biǎn é, yíng lián yǔ pái fāng"
name_en: "Threshold hardware, display signs and gates"
category: architecture
era: "Historic architecture"
region: "China"
primitives: [border, icon, copy]
recognizability: 4
implementability: 5
risk: medium
tier: 2
verified: true
---

## Meaning

Structural and informational threshold components have distinct functions. Gate plaques and paired inscriptions can explain a route or purpose.

## Visual specification

- Frame a live sign above a doorway, and use repeating shallow modules for a lattice.

## Web implementation

- Use `h2` for the plaque’s informational role, separate text for paired inscriptions, and label door-hardware icons in a glossary.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for travel collections, cultural maps or guided narratives.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `architecture-eaves`.

## Anti-patterns

- Avoid borrowing ceremonial signboard wording for everyday state controls.

## Taboos & sensitivities

- Memorial and ritual architecture require exact context.

## References

- [The workmanship of wooden windows](https://ylj.suzhou.gov.cn/szsylj/ylys/202404/613a96d3071d489d82e3b0f303e41754.shtml) · Suzhou Gardens Bureau · Reference only · Window photographs
- [Gushan ceremonial arches](https://gl.fuzhou.gov.cn/zwgk/ztzl/mdzsqxfd/202207/t20220712_4396663.htm) · Fuzhou Guling Tourism Authority · Reference only · Site images
- [Beijing Central Axis](https://whc.unesco.org/en/list/1714) · UNESCO World Heritage Centre · Reference only · Site maps and photographs
