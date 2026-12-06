---
id: folk-art-shadow
name_zh: "皮影"
pinyin: "pí yǐng"
name_en: "Shadow theatre silhouette"
category: folk-art
era: "Living tradition"
region: "China"
primitives: [icon, motion, color]
recognizability: 5
implementability: 5
risk: medium
tier: 1
verified: true
---

## Meaning

Shadow puppetry uses articulated silhouettes shown against a lit screen. Joint construction permits motion in discrete parts.

## Visual specification

- Use a fixed pivot at each painted or perforated limb junction.

## Web implementation

- Create an SVG arm group with explicit transform origin. Use buttons to step through poses and a still under reduced motion.
- Honor `prefers-reduced-motion` and keep all actions and states available without animation.

## Usage

- Suitable for workshop pages, local archives or festival education.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `opera-sparse-stage`.

## Anti-patterns

- Avoid copying a troupe’s signature figures without their permission.

## Taboos & sensitivities

- Credit regional troupe and artisan when using documented figures.

## References

- [Chinese shadow puppetry](https://ich.unesco.org/en/RL/chinese-shadow-puppetry-00421) · UNESCO Intangible Cultural Heritage · Reference only · Community photographs and video
