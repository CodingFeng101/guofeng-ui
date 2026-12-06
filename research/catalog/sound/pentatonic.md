---
id: sound-pentatonic
name_zh: "宫商角徵羽"
pinyin: "gōng shāng jué zhǐ yǔ"
name_en: "Five-tone scale and modes"
category: sound
era: "Historical and living practices"
region: "China"
primitives: [sound]
recognizability: 4
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Five degree names organize pentatonic modes with different centers. A modern equally tempered demo is an implementation choice.

## Visual specification

- Start with C D E G A as a demo and vary which note is treated as the tonal center.

## Web implementation

- Use `f = 440 * 2 ** ((midi-69)/12)` at semitone offsets 0, 2, 4, 7 and 9. Schedule a brief two-note success phrase on a selected center.
- Start audio only after a deliberate user action and retain a mute control.

## Usage

- Suitable for opt-in interaction feedback, instrument glossaries or museum audio demos.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `sound-guqin`.

## Anti-patterns

- Avoid presenting equal temperament as the tuning of all historic instruments.

## Taboos & sensitivities

- None known

## References

- [Traditional music examples and pentatonic modes](https://folkways-media.si.edu/docs/folkways/artwork/FW04091.pdf#page=4) · Smithsonian Folkways · Reference only
- [Web Audio API](https://www.w3.org/TR/webaudio-1.0/) · W3C · W3C document licence
- A directly reusable high-resolution image has not been verified for this card.
