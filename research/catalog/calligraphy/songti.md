---
id: calligraphy-songti
name_zh: "宋体"
pinyin: "sòng tǐ"
name_en: "Song-style print serif"
category: calligraphy
era: "Ming–Qing print forms; modern digital"
region: "China"
primitives: [font]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Historical woodblock lettering varied across Song editions. Modern Song-style serif type represents a separate print and digital direction with marked stroke contrast.

## Visual specification

- Fine horizontal strokes and heavier verticals supported by terminal details.

## Web implementation

- Use Noto Serif SC in titles and editorial reading, sizing captions independently to keep fine strokes legible.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for editorial headings, annotated specimens or reading controls.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `calligraphy-fangsong`.

## Anti-patterns

- Avoid asserting that modern Song serif reproduces all Song blocks.

## Taboos & sensitivities

- None known

## References

- [Qing late imperial printinghouses](https://www.dpm.org.cn/research_talk/251950.html) · Palace Museum · Reference only
- [Song printed editions](https://gwh.pku.edu.cn/info/1159/1225.htm) · Peking University ancient books committee · Reference only · Edition images on page
- [Noto Serif SC upstream package metadata](https://api.github.com/repos/google/fonts/contents/ofl/notoserifsc) · Google Fonts / Noto · Metadata reference; SIL OFL 1.1 font
