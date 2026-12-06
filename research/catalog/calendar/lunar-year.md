---
id: calendar-lunar-year
name_zh: "农历纪年"
pinyin: "nóng lì jì nián"
name_en: "Lunisolar date and year"
category: calendar
era: "Traditional system and modern tables"
region: "China"
primitives: [time, copy]
recognizability: 5
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

The Chinese calendar has lunar months and solar coordination, including intercalary months. Observational and computational standards matter near boundaries.

## Visual specification

- Display both calendar dates and a visible leap-month flag where applicable.

## Web implementation

- Cache annual official tables, represent leap month explicitly, and show a plain civil date beyond verified coverage. Recompute on time-zone change or tab return.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for date-aware homepages, festival pages or educational timetables.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `calendar-lichun`.

## Anti-patterns

- Avoid deriving lunar dates from a fixed offset after new year.

## Taboos & sensitivities

- None known

## References

- [Gregorian–lunar calendar conversion](https://www.hko.gov.hk/en/gts/time/conversion1_text.htm) · Hong Kong Observatory · Reference only
- [Heavenly stems and earthly branches](https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm) · Hong Kong Observatory · Reference only
- A directly reusable high-resolution image has not been verified for this card.
