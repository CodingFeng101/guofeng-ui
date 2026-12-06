---
id: sound-dizi
name_zh: "笛"
pinyin: "dí"
name_en: "Bright dizi-inspired flute cue"
category: sound
era: "Qing example and modern synthesis"
region: "China"
primitives: [sound]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

Dizi are transverse flutes in the cited collection. A brighter harmonic group can suggest a distinct interface sound profile.

## Visual specification

- A pronounced upper harmonic and shorter rise than the xiao-like cue.

## Web implementation

- Combine sine oscillators at f, 2f and 3f with weights 1, 0.18 and 0.08 and use a 130ms envelope.
- Start audio only after a deliberate user action and retain a mute control.

## Usage

- Suitable for opt-in interaction feedback, instrument glossaries or museum audio demos.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `sound-chime-bells`.

## Anti-patterns

- Avoid high frequencies at piercing volumes.

## Taboos & sensitivities

- None known

## References

- [Dizi](https://www.metmuseum.org/art/collection/search/500635) · Metropolitan Museum of Art · Reference text; check Open Access flag · Object image
- [Web Audio API](https://www.w3.org/TR/webaudio-1.0/) · W3C · W3C document licence
