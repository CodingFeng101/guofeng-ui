---
id: calendar-qingming
name_zh: "清明"
pinyin: "qīng míng"
name_en: "Pure Brightness"
category: calendar
era: "Longstanding calendar; Qing verse"
region: "China"
primitives: [time, color, copy]
recognizability: 4
implementability: 5
risk: medium
tier: 2
verified: true
---

## Meaning

The term begins at solar longitude 15°. The Qing album describes growing wheat in the ode through the line “穎茁千畦麥” (yǐng zhuó qiān qí mài); treat the image as cultural context, with regional weather left to local observations.

## Visual specification

- Use the modern token `fish-belly-white` (#F7F4ED) as a seasonal design accent and pair it with a visible name and date.

## Web implementation

- Store annual term start instants by longitude and sort them in UTC. Select the latest instant at or before the clock, display it in the user’s selected time zone, and switch only a small CSS accent.
- Measure foreground/background contrast and retain a non-color cue for interactive status.

## Usage

- Suitable for date-aware homepages, festival pages or educational timetables.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `calendar-guyu`.

## Anti-patterns

- Avoid activating this term on an invariant civil day or presenting the poem as a weather prediction.

## Taboos & sensitivities

- Qingming also has commemorative practices; avoid celebratory defaults on memorial pages.

## References

- [The 24 Solar Terms](https://www.hko.gov.hk/en/gts/time/24solarterms.htm) · Hong Kong Observatory · Reference only
- [Dates and times of the 24 Solar Terms](https://www.hko.gov.hk/en/gts/astronomy/Solar_Term.htm) · Hong Kong Observatory · Reference only
- [Qing transcription of Imperial Ode to Twenty-Four Solar Terms](https://digitalarchive.npm.gov.tw/Collection/Detail/3085?dep=P) · National Palace Museum, Taipei / Mianning · Historical text public domain; check the collection image use level · High-resolution album viewer
- [The twenty-four solar terms](https://ich.unesco.org/en/RL/the-twenty-four-solar-terms-knowledge-of-time-and-practices-developed-in-china-through-observation-of-the-suns-annual-motion-00647) · UNESCO Intangible Cultural Heritage · Reference only · Community examples
