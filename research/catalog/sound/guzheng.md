---
id: sound-guzheng
name_zh: "古筝"
pinyin: "gǔ zhēng"
name_en: "Zheng-inspired pluck"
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

A zheng is a plucked zither with bridges. The UI translation uses an articulated attack followed by a string-like decay.

## Visual specification

- Sharp but quiet beginning with a soft upper partial.

## Web implementation

- Trigger a sawtooth through a 1.6kHz low-pass filter, decay to near silence over 160ms and optionally add a second lower-velocity note.
- Start audio only after a deliberate user action and retain a mute control.

## Usage

- Suitable for opt-in interaction feedback, instrument glossaries or museum audio demos.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `sound-pipa`.

## Anti-patterns

- Avoid a long glissando every time the user clicks.

## Taboos & sensitivities

- None known

## References

- [Chizhou Zheng](https://www.metmuseum.org/art/collection/search/500623) · Metropolitan Museum of Art · Reference text; check Open Access flag · Object image
- [Web Audio API](https://www.w3.org/TR/webaudio-1.0/) · W3C · W3C document licence
