---
id: mounting-and-books-woodblock-frame
name_zh: "版框与界栏"
pinyin: "bǎn kuàng yǔ jiè lán"
name_en: "Print frame and ruled columns"
category: mounting-and-books
era: "Imperial-era books"
region: "China"
primitives: [border, layout]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

The book frame defines the printed text block. Internal ruled lines separate columns in some editions.

## Visual specification

- Thin outer rule plus lighter internal guides at the column interval.

## Web implementation

- Use a semantic article with `border:1px solid` and a removable CSS repeating gradient for ornamental guide lines.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `dynasties-ming`.

## Anti-patterns

- Avoid forcing decorative rules through letters.

## Taboos & sensitivities

- None known

## References

- [Traditional book page format](https://gwh.pku.edu.cn/info/1159/1203.htm) · Peking University ancient books committee · Reference only · Page diagram
