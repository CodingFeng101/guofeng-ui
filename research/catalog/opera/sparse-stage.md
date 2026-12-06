---
id: opera-sparse-stage
name_zh: "一桌二椅与守旧"
pinyin: "yī zhuō èr yǐ yǔ shǒu jiù"
name_en: "Minimal stage props and backdrop"
category: opera
era: "Traditional stage practice"
region: "China"
primitives: [layout, border]
recognizability: 4
implementability: 5
risk: low
tier: 1
verified: false
---

## Meaning

Traditional staging can evoke space with a small set of furniture and a backdrop. Reassigning meaning through placement is the useful design translation.

**Open verification.** Precise backdrop terminology and placement should be tied to theater records.

## Visual specification

- Keep a constant backdrop, one central content table and two supporting positions.

## Web implementation

- Use a CSS grid with two side areas only when they serve functions; collapse supporting items beneath the principal one on mobile.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for production pages, stage explainers or performance guides.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `folk-art-shadow`.

## Anti-patterns

- Avoid adding props that have no role in the reader’s task.

## Taboos & sensitivities

- None known

## References

- [Production talk on traditional Peking opera staging](https://www.chncpa.org/zxdt_331/zxdtlm/mtsj_334/201608/t20160823_125847.shtml) · National Centre for the Performing Arts · Reference only · Production context
- [Peking opera](https://ich.unesco.org/en/RL/peking-opera-00418?RL=00418) · UNESCO Intangible Cultural Heritage · Reference only · Performance documentation
