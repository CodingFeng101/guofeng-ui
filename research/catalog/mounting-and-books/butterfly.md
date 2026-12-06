---
id: mounting-and-books-butterfly
name_zh: "蝴蝶装"
pinyin: "hú dié zhuāng"
name_en: "Butterfly binding"
category: mounting-and-books
era: "Historical woodblock book binding"
region: "China"
primitives: [layout]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

The fold and joining of printed sheets influence which surfaces become a spread. A facsimile should retain blank sides when they are part of the artifact.

## Visual specification

- Use a two-leaf diagram centered at the adhered fold.

## Web implementation

- Represent blank and printed leaf sides as data and construct spreads from the proper sequence.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-wrapped-back`.

## Anti-patterns

- Avoid flattening every blank side away in educational views.

## Taboos & sensitivities

- None known

## References

- [Ancient book conservation manual](https://www.nlc.cn/migrated/pcab.nlc.cn/gjbhzs/bm/201412/P020150309516939790893.pdf) · National Library of China · Reference only · Illustrated binding diagrams
