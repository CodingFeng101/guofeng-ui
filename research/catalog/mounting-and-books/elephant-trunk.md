---
id: mounting-and-books-elephant-trunk
name_zh: "象鼻与书耳"
pinyin: "xiàng bí yǔ shū ěr"
name_en: "Fold-zone stems and margin labels"
category: mounting-and-books
era: "Imperial-era books"
region: "China"
primitives: [border, layout]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

The book-layout source explains named parts of the print system. These can be translated into fold marks and compact marginal annotations.

## Visual specification

- Use a narrow straight fold-zone graphic plus a separate outer-margin label.

## Web implementation

- Draw the fold ornament with SVG and use a semantic `aside` for an edition-specific tab.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-book-margins`.

## Anti-patterns

- Avoid naming arbitrary header ornaments after print parts.

## Taboos & sensitivities

- None known

## References

- [Traditional book page format](https://gwh.pku.edu.cn/info/1159/1203.htm) · Peking University ancient books committee · Reference only · Page diagram
