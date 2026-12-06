---
id: calligraphy-ou-kai
name_zh: "欧体"
pinyin: "ōu tǐ"
name_en: "Ou regular script"
category: calligraphy
era: "Tang model"
region: "China"
primitives: [font]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

Ouyang Xun is a major regular-script model, and his influence is recorded in Song editions. The linked museum work is a running-regular example.

## Visual specification

- A narrowly proportioned specimen can inform a compact title block with generous surrounding margins.

## Web implementation

- Set the title on a narrow inline grid, testing multi-character titles before adopting a dedicated glyph set.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for editorial headings, annotated specimens or reading controls.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `calligraphy-zhao-kai`.

## Anti-patterns

- Avoid compressing text using `transform:scaleX()`.

## Taboos & sensitivities

- None known

## References

- [Ouyang Xun's Busang reading model](https://www.dpm.org.cn/explode/others/256953.html) · Palace Museum · Reference only · Object reproduction
- [Song printed editions](https://gwh.pku.edu.cn/info/1159/1225.htm) · Peking University ancient books committee · Reference only · Edition images on page
