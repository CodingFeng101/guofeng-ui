---
id: opera-face-change
name_zh: "川剧变脸"
pinyin: "chuān jù biàn liǎn"
name_en: "Sichuan opera face-changing transition"
category: opera
era: "Living opera tradition"
region: "China"
primitives: [motion, icon]
recognizability: 4
implementability: 4
risk: medium
tier: 2
verified: true
---

## Meaning

Face-changing is associated with Sichuan performance. A digital analogy can use an immediate change of shown state while preserving the performer’s framing.

## Visual specification

- One stable face-sized aperture and independently authored successive graphic states.

## Web implementation

- Use a short, user-triggered crossfade and announce the new labeled state. Provide a zero-animation preference.
- Honor `prefers-reduced-motion` and keep all actions and states available without animation.

## Usage

- Suitable for production pages, stage explainers or performance guides.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `opera-kunqu`.

## Anti-patterns

- Avoid high-frequency flashing and claims to teach proprietary performer methods.

## Taboos & sensitivities

- Respect practitioners’ performance knowledge and performance recording rights.

## References

- [Sichuan opera and its revival](https://www.ihchina.cn/art/detail/id/22414.html) · China ICH Museum · Reference only · Performance examples
