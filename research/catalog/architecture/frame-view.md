---
id: architecture-frame-view
name_zh: "框景、漏窗与月洞门"
pinyin: "kuāng jǐng, lòu chuāng yǔ yuè dòng mén"
name_en: "Framed views, pierced windows and moon gates"
category: architecture
era: "Historical garden strategies"
region: "China"
primitives: [border, layout]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Garden openings determine what can be seen from a given position. A shaped aperture creates emphasis while the surrounding wall remains quiet.

## Visual specification

- Use one circle or open lattice and place the focal image in its middle third.

## Web implementation

- Mask decorative imagery with `border-radius:50%` or an SVG clip path and preserve a rectangular clickable target.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for travel collections, cultural maps or guided narratives.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `architecture-jiangnan`.

## Anti-patterns

- Avoid clipping titles and focus outlines into aperture shapes.

## Taboos & sensitivities

- None known

## References

- [Suzhou garden architecture](https://ylj.suzhou.gov.cn/szsylj/ylwh/201903/e2e2a80479bf46b7977a8c6ece126555.shtml) · Suzhou Gardens Bureau · Reference only · Garden photographs
- [The workmanship of wooden windows](https://ylj.suzhou.gov.cn/szsylj/ylys/202404/613a96d3071d489d82e3b0f303e41754.shtml) · Suzhou Gardens Bureau · Reference only · Window photographs
- [Classical Gardens of Suzhou](https://whc.unesco.org/en/list/813/) · UNESCO World Heritage Centre · Reference only · Site gallery
