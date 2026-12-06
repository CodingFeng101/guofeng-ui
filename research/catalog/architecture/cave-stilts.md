---
id: architecture-cave-stilts
name_zh: "窑洞与吊脚楼"
pinyin: "yáo dòng yǔ diào jiǎo lóu"
name_en: "Cave dwellings and stilt houses"
category: architecture
era: "Historical regional housing forms"
region: "China"
primitives: [layout, icon]
recognizability: 4
implementability: 3
risk: medium
tier: 2
verified: false
---

## Meaning

Cave dwellings and stilt-based buildings respond to differing landscapes. The linked sources supply regional comparison, while direct specimen records remain pending.

**Open verification.** Direct studies on Loess Plateau cave houses and local stilt houses pending.

## Visual specification

- Contrast an excavated arched section with raised floor supports.

## Web implementation

- Draw each section using SVG path and rect layers, and expose slope and ground in text.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for travel collections, cultural maps or guided narratives.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `architecture-arcade-shikumen`.

## Anti-patterns

- Avoid using the two models interchangeably.

## Taboos & sensitivities

- Attribute the stilt-house tradition to the actual community and site.

## References

- [Suzhou garden architecture](https://ylj.suzhou.gov.cn/szsylj/ylwh/201903/e2e2a80479bf46b7977a8c6ece126555.shtml) · Suzhou Gardens Bureau · Reference only · Garden photographs
- [Three regional garden traditions](https://lhsr.sh.gov.cn/jnylwh/20220627/85ea0ce2a1ac44dab5effe579922fd1b.html) · Shanghai Landscaping and City Appearance Bureau · Reference only · Illustrated examples
