---
id: calendar-stems-branches
name_zh: "天干地支"
pinyin: "tiān gān dì zhī"
name_en: "Stems and branches"
category: calendar
era: "Traditional cycles"
region: "China"
primitives: [time, copy]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

Ten stems and twelve branches pair in a 60-position cycle. Calendar conventions differ by application.

## Visual specification

- Use one readable pair next to its numeric year label and a visible cycle legend.

## Web implementation

- Anchor a modulo-60 lookup to a published year, test negative offsets, and label the cycle’s boundary convention.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for date-aware homepages, festival pages or educational timetables.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `myth-and-science-lunar-mansions`.

## Anti-patterns

- Avoid astrology-style personality scores in functional workflows.

## Taboos & sensitivities

- None known

## References

- [Heavenly stems and earthly branches](https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm) · Hong Kong Observatory · Reference only
- [Gregorian–lunar calendar conversion](https://www.hko.gov.hk/en/gts/time/conversion1_text.htm) · Hong Kong Observatory · Reference only
- A directly reusable high-resolution image has not been verified for this card.
