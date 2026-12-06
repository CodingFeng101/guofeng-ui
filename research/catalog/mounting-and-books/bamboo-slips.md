---
id: mounting-and-books-bamboo-slips
name_zh: "简册"
pinyin: "jiǎn cè"
name_en: "Bound bamboo or wooden slips"
category: mounting-and-books
era: "Early manuscript formats"
region: "China"
primitives: [layout, border]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

Individual slips were bound together into a reading unit. Their discrete strips make a visual distinction between support and text.

## Visual specification

- Repeat narrow slats with two horizontally aligned tying zones.

## Web implementation

- Use `grid-auto-columns:minmax(2rem, 1fr)` and one marker per slip in a labeled diagram. Keep transcript readable below.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `dynasties-qin-han`.

## Anti-patterns

- Avoid suggesting every ancient text was on bamboo.

## Taboos & sensitivities

- None known

## References

- [Ancient book conservation manual](https://www.nlc.cn/migrated/pcab.nlc.cn/gjbhzs/bm/201412/P020150309516939790893.pdf) · National Library of China · Reference only · Illustrated binding diagrams
