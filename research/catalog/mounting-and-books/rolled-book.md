---
id: mounting-and-books-rolled-book
name_zh: "卷轴装"
pinyin: "juàn zhóu zhuāng"
name_en: "Roll book binding"
category: mounting-and-books
era: "Historical manuscript format"
region: "China"
primitives: [layout, motion]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

A continuous sheet can be wrapped around an axis. Page breaks in a digital edition are an editorial intervention.

## Visual specification

- Use a single continuous field rather than an artificial repeating page edge.

## Web implementation

- Provide pointer and keyboard navigation with chapter anchors at documented breaks. Never block selection or find-in-page.
- Honor `prefers-reduced-motion` and keep all actions and states available without animation.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-accordion`.

## Anti-patterns

- Avoid progress displays that depend on fake sheet length.

## Taboos & sensitivities

- None known

## References

- [Ancient book conservation manual](https://www.nlc.cn/migrated/pcab.nlc.cn/gjbhzs/bm/201412/P020150309516939790893.pdf) · National Library of China · Reference only · Illustrated binding diagrams
