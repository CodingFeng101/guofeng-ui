---
id: architecture-hui-courtyard
name_zh: "徽派与四合院"
pinyin: "huī pài yǔ sì hé yuàn"
name_en: "Huizhou and enclosed courtyard dwelling layouts"
category: architecture
era: "Historical residential forms"
region: "China"
primitives: [layout, border]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

Huizhou houses and northern courtyard dwellings offer different regional enclosure strategies. White walls, dark roofs and stepped horse-head gables form one Huizhou direction.

## Visual specification

- Build a protected quiet center and mark surrounding paths with a dark line. Draw a stepped gable separately.

## Web implementation

- Use CSS grid template areas around a central card or search area and keep an obvious, keyboard-reachable entrance.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for travel collections, cultural maps or guided narratives.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `regions-huizhou`.

## Anti-patterns

- Avoid collapsing regional dwellings into a single supposed national floor plan.

## Taboos & sensitivities

- None known

## References

- [Traditional Beijing courtyard dwellings](https://www.beijing.gov.cn/tsbj/sxym/202007/t20200713_1946380.html) · Beijing municipal government · Reference only · Illustrated local example
- [Ancient Villages in Southern Anhui: Xidi and Hongcun](https://whc.unesco.org/en/list/1002/) · UNESCO World Heritage Centre · Reference only · Site photographs
- [Beijing Central Axis](https://whc.unesco.org/en/list/1714) · UNESCO World Heritage Centre · Reference only · Site maps and photographs
- [Suzhou garden architecture](https://ylj.suzhou.gov.cn/szsylj/ylwh/201903/e2e2a80479bf46b7977a8c6ece126555.shtml) · Suzhou Gardens Bureau · Reference only · Garden photographs
