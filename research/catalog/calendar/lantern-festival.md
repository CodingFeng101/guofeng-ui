---
id: calendar-lantern-festival
name_zh: "元宵"
pinyin: "yuán xiāo"
name_en: "Lantern Festival"
category: calendar
era: "Living festival"
region: "China"
primitives: [time, icon]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

The first lunar month’s fifteenth day is associated with lantern celebrations. Regional forms of participation vary.

## Visual specification

- Display a quiet lantern outline with an optional riddle panel.

## Web implementation

- Resolve month 1 day 15 via a lunar conversion fixture and show a keyboard-reachable riddle toggle.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for date-aware homepages, festival pages or educational timetables.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `calendar-qingming-festival`.

## Anti-patterns

- Avoid flashing lanterns and inaccessible image-only riddles.

## Taboos & sensitivities

- None known

## References

- [Chinese traditional festival observances](https://kz.china-embassy.gov.cn/chn/gyzg/zggk/jieri/) · Chinese Embassy in Kazakhstan · Reference only
- [Gregorian–lunar calendar conversion](https://www.hko.gov.hk/en/gts/time/conversion1_text.htm) · Hong Kong Observatory · Reference only
- A directly reusable high-resolution image has not been verified for this card.
