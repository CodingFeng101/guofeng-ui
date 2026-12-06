---
id: sound-pipa
name_zh: "琵琶"
pinyin: "pí pá"
name_en: "Pipa-inspired attack"
category: sound
era: "Historical instrument and modern synthesis"
region: "China"
primitives: [sound]
recognizability: 4
implementability: 4
risk: low
tier: 1
verified: true
---

## Meaning

The pipa is a plucked lute with techniques that produce sharply timed attacks. A click sound can borrow its pulse profile.

## Visual specification

- Use a brief bright onset and quickly attenuated higher frequencies.

## Web implementation

- Use a triangle oscillator with 3ms gain rise and 80ms decay. Mix a short filtered onset noise only at quiet volume.
- Start audio only after a deliberate user action and retain a mute control.

## Usage

- Suitable for opt-in interaction feedback, instrument glossaries or museum audio demos.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `sound-xiao`.

## Anti-patterns

- Avoid simulating a full performance through rapid UI notifications.

## Taboos & sensitivities

- None known

## References

- [The Pipa](https://www.metmuseum.org/essays/the-pipa) · Metropolitan Museum of Art · Reference only · Instrument examples
- [Web Audio API](https://www.w3.org/TR/webaudio-1.0/) · W3C · W3C document licence
