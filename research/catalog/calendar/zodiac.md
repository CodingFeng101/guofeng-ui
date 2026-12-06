---
id: calendar-zodiac
name_zh: "生肖"
pinyin: "shēng xiào"
name_en: "Zodiac animals"
category: calendar
era: "Traditional cycle and living practice"
region: "China"
primitives: [time, icon]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

A twelve-animal sequence accompanies branches in familiar calendar use. Calendar year boundaries should be explicit.

## Visual specification

- Use twelve individually labeled silhouettes, keeping likeness readable without color.

## Web implementation

- Use a verified lunar year to index an SVG symbol lookup and show text for the active animal.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for date-aware homepages, festival pages or educational timetables.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `calendar-lunar-year`.

## Anti-patterns

- Avoid assigning compatibility or ability from a birth year.

## Taboos & sensitivities

- None known

## References

- [Heavenly stems and earthly branches](https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm) · Hong Kong Observatory · Reference only
- [Gregorian–lunar calendar conversion](https://www.hko.gov.hk/en/gts/time/conversion1_text.htm) · Hong Kong Observatory · Reference only
- A directly reusable high-resolution image has not been verified for this card.
