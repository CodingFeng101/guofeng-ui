---
id: sound-stone-chime
name_zh: "磬"
pinyin: "qìng"
name_en: "Stone chime"
category: sound
era: "Historical percussion"
region: "China"
primitives: [sound, icon]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

A stone chime produces a struck transient. Its specification here is a synthetic interface sound inspired by short resonant decay.

## Visual specification

- Dry onset plus two quieter partials with separate release times.

## Web implementation

- Use two sines at 780Hz and 1210Hz with 40ms and 110ms decays plus a low click layer; hard-limit simultaneous sounds.
- Start audio only after a deliberate user action and retain a mute control.

## Usage

- Suitable for opt-in interaction feedback, instrument glossaries or museum audio demos.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `sound-drum`.

## Anti-patterns

- Avoid overclaiming physical acoustic authenticity.

## Taboos & sensitivities

- None known

## References

- [The Many Sounds of Stone](https://www.metmuseum.org/de/perspectives/sounds-of-stone) · Metropolitan Museum of Art · Reference only · Instrument photographs and sound discussion
- [Web Audio API](https://www.w3.org/TR/webaudio-1.0/) · W3C · W3C document licence
