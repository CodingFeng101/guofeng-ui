---
id: sound-xiao
name_zh: "箫"
pinyin: "xiāo"
name_en: "Breathy xiao-inspired flute cue"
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

The xiao is an end-blown flute. Its orientation and controllable breath offer a useful timbral direction distinct from a pluck.

## Visual specification

- Air noise shared with a gently rising narrow pitch.

## Web implementation

- Mix a sine with low-level band-pass noise centered near 1kHz and fade in over 45ms.
- Start audio only after a deliberate user action and retain a mute control.

## Usage

- Suitable for opt-in interaction feedback, instrument glossaries or museum audio demos.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `sound-dizi`.

## Anti-patterns

- Avoid presenting breath noise as a recording.

## Taboos & sensitivities

- None known

## References

- [Yuping Xiao](https://www.metmuseum.org/art/collection/search/718397) · Metropolitan Museum of Art · Reference text; check Open Access flag · Object image
- [Web Audio API](https://www.w3.org/TR/webaudio-1.0/) · W3C · W3C document licence
