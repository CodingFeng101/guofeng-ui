---
id: sound-drum
name_zh: "鼓"
pinyin: "gǔ"
name_en: "Drum pulse"
category: sound
era: "Historic percussion family"
region: "China"
primitives: [sound, motion]
recognizability: 4
implementability: 5
risk: medium
tier: 2
verified: true
---

## Meaning

Drums mark pulses in varied ritual, military and theatrical settings. The UI effect uses a brief non-ceremonial pulse.

## Visual specification

- A low center note and a quiet onset fading together.

## Web implementation

- Ramp a sine from 130Hz to 75Hz over 55ms and apply a short descending gain envelope.
- Start audio only after a deliberate user action and retain a mute control.

## Usage

- Suitable for opt-in interaction feedback, instrument glossaries or museum audio demos.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `sound-slip-click`.

## Anti-patterns

- Avoid using urgent repetitive pulses for a harmless status change.

## Taboos & sensitivities

- Ceremonial patterns deserve context when directly referenced.

## References

- [Music and Art of China](https://www.metmuseum.org/de/essays/music-and-art-of-china) · Metropolitan Museum of Art · Reference only · Instrument examples
- [Web Audio API](https://www.w3.org/TR/webaudio-1.0/) · W3C · W3C document licence
