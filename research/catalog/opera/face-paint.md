---
id: opera-face-paint
name_zh: "京剧脸谱"
pinyin: "jīng jù liǎn pǔ"
name_en: "Peking opera face painting"
category: opera
era: "Living opera tradition"
region: "China"
primitives: [color, icon]
recognizability: 4
implementability: 4
risk: medium
tier: 1
verified: true
---

## Meaning

Face painting combines contour and color to characterize roles. Individual roles and dramatic traditions matter when explaining conventional red, black and white associations.

## Visual specification

- Use simple colored regions to annotate an attributed role, with labeled patches and a visible name.

## Web implementation

- Render each color as a button toggling explanatory text. Never encode the association using color alone.
- Measure foreground/background contrast and retain a non-color cue for interactive status.

## Usage

- Suitable for production pages, stage explainers or performance guides.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `opera-costume`.

## Anti-patterns

- Avoid a generic red equals loyal or white equals villain rule in user badges.

## Taboos & sensitivities

- Avoid assigning character or ethnicity traits to modern people through makeup comparisons.

## References

- [Peking opera](https://ich.unesco.org/en/RL/peking-opera-00418?RL=00418) · UNESCO Intangible Cultural Heritage · Reference only · Performance documentation
- [Beijing face-painting heritage entry](https://www.beijing.gov.cn/renwen/bjgk/hdgk/hdfy/202208/t20220822_2797603.html) · Beijing municipal government · Reference only · Makeup examples
