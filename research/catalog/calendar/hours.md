---
id: calendar-hours
name_zh: "十二时辰"
pinyin: "shí èr shí chen"
name_en: "Twelve traditional double-hours"
category: calendar
era: "Traditional timekeeping"
region: "China"
primitives: [time, layout]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: false
---

## Meaning

The twelve branches can label double-hour ranges. The first, 子 (zǐ), conventionally spans late evening and early morning across civil midnight.

**Open verification.** Day boundary and ritual conventions are application-specific.

## Visual specification

- Display a twelve-cell clock keyed to time-zone and date settings.

## Web implementation

- Map 23:00–00:59 to index 0 with `Math.floor(((hour + 1) % 24) / 2)`; test around the daylight transition.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for date-aware homepages, festival pages or educational timetables.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `calendar-zodiac`.

## Anti-patterns

- Avoid assuming a server-time-zone value reflects the local user’s hour.

## Taboos & sensitivities

- None known

## References

- [Heavenly stems and earthly branches](https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm) · Hong Kong Observatory · Reference only
- A directly reusable high-resolution image has not been verified for this card.
