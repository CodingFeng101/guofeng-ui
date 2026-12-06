---
id: sound-guqin
name_zh: "古琴泛音"
pinyin: "gǔ qín fàn yīn"
name_en: "Guqin harmonic-inspired sound"
category: sound
era: "Historical and living repertoire"
region: "China"
primitives: [sound]
recognizability: 4
implementability: 4
risk: low
tier: 1
verified: true
---

## Meaning

Guqin performance distinguishes open, stopped and harmonic sounds. The harmonics offer a light transient direction for interaction design.

## Visual specification

- Use a compact pluck and two gently falling partials.

## Web implementation

- Schedule sine oscillators at 2f and 3f with 0.008s attack and 0.3s release. Use quiet level and a labeled play control.
- Start audio only after a deliberate user action and retain a mute control.

## Usage

- Suitable for opt-in interaction feedback, instrument glossaries or museum audio demos.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `sound-guzheng`.

## Anti-patterns

- Avoid claiming an oscillator patch reproduces a player’s articulation.

## Taboos & sensitivities

- None known

## References

- [Guqin and its music](https://ich.unesco.org/en/RL/guqin-and-its-music-00061) · UNESCO Intangible Cultural Heritage · Reference only · Instrument and performance media
- [Web Audio API](https://www.w3.org/TR/webaudio-1.0/) · W3C · W3C document licence
