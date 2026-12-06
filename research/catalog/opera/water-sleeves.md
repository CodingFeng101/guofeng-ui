---
id: opera-water-sleeves
name_zh: "水袖"
pinyin: "shuǐ xiù"
name_en: "Water-sleeve gesture"
category: opera
era: "Living opera traditions"
region: "China"
primitives: [motion, icon]
recognizability: 4
implementability: 5
risk: low
tier: 1
verified: false
---

## Meaning

Sleeve extensions can make a performer’s gesture visible at stage distance. Choreography and dramatic meaning vary by role and production.

**Open verification.** Gesture meanings need production-specific verification.

## Visual specification

- Start with a rest pose, a clear swing arc and a held final pose.

## Web implementation

- Animate one tapered sleeve group along a short transform path after click. Expose a still and text under reduced motion.
- Honor `prefers-reduced-motion` and keep all actions and states available without animation.

## Usage

- Suitable for production pages, stage explainers or performance guides.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `opera-gesture`.

## Anti-patterns

- Avoid applying sleeve motion to every dropdown.

## Taboos & sensitivities

- None known

## References

- [Kun Qu opera](https://ich.unesco.org/en/RL/kun-qu-opera-00004) · UNESCO Intangible Cultural Heritage · Reference only · Performance media
- [Peking opera](https://ich.unesco.org/en/RL/peking-opera-00418?RL=00418) · UNESCO Intangible Cultural Heritage · Reference only · Performance documentation
