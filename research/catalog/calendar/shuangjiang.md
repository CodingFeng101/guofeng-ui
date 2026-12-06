---
id: calendar-shuangjiang
name_zh: "霜降"
pinyin: "shuāng jiàng"
name_en: "Frost Descent"
category: calendar
era: "Longstanding calendar; Qing verse"
region: "China"
primitives: [time, color, copy]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

The term begins at solar longitude 210°. The Qing album describes yellowing foliage in the ode through the line “搖落葉全黃” (yáo luò yè quán huáng); treat the image as cultural context, with regional weather left to local observations.

## Visual specification

- Use the modern token `zheshi` (#862617) as a seasonal design accent and pair it with a visible name and date.

## Web implementation

- Store annual term start instants by longitude and sort them in UTC. Select the latest instant at or before the clock, display it in the user’s selected time zone, and switch only a small CSS accent.
- Measure foreground/background contrast and retain a non-color cue for interactive status.

## Usage

- Suitable for date-aware homepages, festival pages or educational timetables.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `calendar-lidong`.

## Anti-patterns

- Avoid activating this term on an invariant civil day or presenting the poem as a weather prediction.

## Taboos & sensitivities

- None known

## References

- [The 24 Solar Terms](https://www.hko.gov.hk/en/gts/time/24solarterms.htm) · Hong Kong Observatory · Reference only
- [Dates and times of the 24 Solar Terms](https://www.hko.gov.hk/en/gts/astronomy/Solar_Term.htm) · Hong Kong Observatory · Reference only
- [Qing transcription of Imperial Ode to Twenty-Four Solar Terms](https://digitalarchive.npm.gov.tw/Collection/Detail/3085?dep=P) · National Palace Museum, Taipei / Mianning · Historical text public domain; check the collection image use level · High-resolution album viewer
- [The twenty-four solar terms](https://ich.unesco.org/en/RL/the-twenty-four-solar-terms-knowledge-of-time-and-practices-developed-in-china-through-observation-of-the-suns-annual-motion-00647) · UNESCO Intangible Cultural Heritage · Reference only · Community examples
