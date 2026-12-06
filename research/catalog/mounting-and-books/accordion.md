---
id: mounting-and-books-accordion
name_zh: "经折装"
pinyin: "jīng zhé zhuāng"
name_en: "Accordion binding"
category: mounting-and-books
era: "Historical book binding"
region: "China"
primitives: [layout, motion]
recognizability: 4
implementability: 5
risk: medium
tier: 2
verified: true
---

## Meaning

A continuous support is folded into repeated panels. The format can serve scriptural books and later works.

## Visual specification

- Use equal-width connected leaves with alternating unobtrusive fold cues.

## Web implementation

- Build a CSS grid for the expanded state and a details-based step view for narrow screens.
- Honor `prefers-reduced-motion` and keep all actions and states available without animation.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-butterfly`.

## Anti-patterns

- Avoid folding sacred text into a parallax decoration.

## Taboos & sensitivities

- Treat scripture excerpts and images as attributed devotional material where applicable.

## References

- [Ancient book conservation manual](https://www.nlc.cn/migrated/pcab.nlc.cn/gjbhzs/bm/201412/P020150309516939790893.pdf) · National Library of China · Reference only · Illustrated binding diagrams
- [Thread-bound book and binding conventions](https://www.nlc.cn/pcab/gjbhzs/sc/20190123_175448.shtml) · National Library of China · Reference only · Collection diagrams and images
