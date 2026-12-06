---
id: sound-chime-bells
name_zh: "编钟"
pinyin: "biān zhōng"
name_en: "Bronze bell set"
category: sound
era: "Bronze Age examples"
region: "China"
primitives: [sound, time]
recognizability: 4
implementability: 4
risk: medium
tier: 2
verified: true
---

## Meaning

The Smithsonian study introduces bronze bell sets and tonal properties. Different strike positions and instruments need separate documentation.

## Visual specification

- Use an inharmonic shimmer over the main tone.

## Web implementation

- Use sine partials at f, 2.41f and 3.11f as an original model and cap release at 350ms for a completion cue.
- Start audio only after a deliberate user action and retain a mute control.

## Usage

- Suitable for opt-in interaction feedback, instrument glossaries or museum audio demos.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `sound-stone-chime`.

## Anti-patterns

- Avoid calling the chosen ratios measured values for an ancient bell.

## Taboos & sensitivities

- Ritual instruments should have attributed museum context.

## References

- [Music in the Bronze Age](https://asia.si.edu/education/educator-resources/teaching-china-with-the-smithsonian/lesson-plans/music-in-the-bronze-age/) · Smithsonian National Museum of Asian Art · Reference only · Illustrated bells and audio links
- [Web Audio API](https://www.w3.org/TR/webaudio-1.0/) · W3C · W3C document licence
