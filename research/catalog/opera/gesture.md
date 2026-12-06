---
id: opera-gesture
name_zh: "程式动作"
pinyin: "chéng shì dòng zuò"
name_en: "Codified stage movement"
category: opera
era: "Living opera traditions"
region: "China"
primitives: [motion, layout]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

Staged movement can evoke events and spaces with sparse props. A web analogy can make intermediate states visible without busy scenery.

## Visual specification

- Use three discrete poses with a stable stage center.

## Web implementation

- Build previous and next buttons with a visible state count and an optional `opacity` transition.
- Honor `prefers-reduced-motion` and keep all actions and states available without animation.

## Usage

- Suitable for production pages, stage explainers or performance guides.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `folk-art-shadow`.

## Anti-patterns

- Avoid labelling assembled generic gesture as a traditional performance sequence.

## Taboos & sensitivities

- None known

## References

- [Peking opera](https://ich.unesco.org/en/RL/peking-opera-00418?RL=00418) · UNESCO Intangible Cultural Heritage · Reference only · Performance documentation
- [Kun Qu opera](https://ich.unesco.org/en/RL/kun-qu-opera-00004) · UNESCO Intangible Cultural Heritage · Reference only · Performance media
