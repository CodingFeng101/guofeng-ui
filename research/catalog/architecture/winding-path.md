---
id: architecture-winding-path
name_zh: "曲廊与曲径"
pinyin: "qū láng yǔ qū jìng"
name_en: "Winding corridors and paths"
category: architecture
era: "Historical garden strategy"
region: "China"
primitives: [layout, motion]
recognizability: 5
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

Garden routes can reveal alternating near and distant views. This can inform a scroll narrative with clearly marked sections.

## Visual specification

- Alternate one foreground anchor and one wider open section along the reading path.

## Web implementation

- Use inline section labels and ordinary scrolling, with optional intersection-based one-time fades.
- Honor `prefers-reduced-motion` and keep all actions and states available without animation.

## Usage

- Suitable for travel collections, cultural maps or guided narratives.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `architecture-jiangnan`.

## Anti-patterns

- Avoid scroll hijacking or compulsory parallax.

## Taboos & sensitivities

- None known

## References

- [Suzhou garden architecture](https://ylj.suzhou.gov.cn/szsylj/ylwh/201903/e2e2a80479bf46b7977a8c6ece126555.shtml) · Suzhou Gardens Bureau · Reference only · Garden photographs
