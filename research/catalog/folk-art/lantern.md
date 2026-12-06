---
id: folk-art-lantern
name_zh: "灯笼与灯彩"
pinyin: "dēng lóng yǔ dēng cǎi"
name_en: "Lantern craft and festival lighting"
category: folk-art
era: "Historical and living practice"
region: "China"
primitives: [icon, color, motion]
recognizability: 4
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Lantern craft combines a support frame and a translucent surface. Festival shapes and illumination vary by place and occasion.

## Visual specification

- Show rib lines inside a restrained form and illuminate only the central fill.

## Web implementation

- Use an SVG with a static radial gradient; let users switch lit and unlit states explicitly.
- Honor `prefers-reduced-motion` and keep all actions and states available without animation.

## Usage

- Suitable for workshop pages, local archives or festival education.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `folk-art-knot`.

## Anti-patterns

- Avoid using flashing as an attention cue.

## Taboos & sensitivities

- None known

## References

- [Qinhuai lantern craft](https://www.ihchina.cn/art/detail/id/14066.html) · China ICH Museum · Reference only · Regional specimens
- [China intangible heritage lists](https://ich.unesco.org/en-state/china-CN) · UNESCO · Reference only
- [Chinese paper-cut](https://ich.unesco.org/en/RL/chinese-paper-cutting-00219) · UNESCO Intangible Cultural Heritage · Reference only · Community photographs and video
