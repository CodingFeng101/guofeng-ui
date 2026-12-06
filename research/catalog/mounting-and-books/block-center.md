---
id: mounting-and-books-block-center
name_zh: "版心与鱼尾"
pinyin: "bǎn xīn yǔ yú wěi"
name_en: "Block center and fishtail marker"
category: mounting-and-books
era: "Imperial-era books"
region: "China"
primitives: [layout, icon]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

The center strip of a printed sheet can contain volume and leaf metadata. A fishtail marker is a characteristic graphic in this zone.

## Visual specification

- Keep a narrow metadata strip and small triangular or split marker.

## Web implementation

- In a facsimile viewer pin the metadata to the center rail and present the triangle as an SVG icon. Surface page numbering in text.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `dynasties-ming`.

## Anti-patterns

- Avoid reproducing the fold marker without the metadata it served.

## Taboos & sensitivities

- None known

## References

- [Traditional book page format](https://gwh.pku.edu.cn/info/1159/1203.htm) · Peking University ancient books committee · Reference only · Page diagram
