---
id: mounting-and-books-book-margins
name_zh: "天头地脚与行款"
pinyin: "tiān tóu dì jiǎo yǔ háng kuǎn"
name_en: "Printed margins and line format"
category: mounting-and-books
era: "Imperial-era books"
region: "China"
primitives: [layout]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

A book can record a fixed number of lines and characters per half-leaf. That metadata belongs to an edition and aids comparison.

## Visual specification

- Record line and glyph counts and distinguish printed margins from display padding.

## Web implementation

- Offer measured fixed columns in facsimile mode and a reflowable prose mode. Store counts as integer edition metadata.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-marginalia`.

## Anti-patterns

- Avoid fixed columns for accessibility-first default reading.

## Taboos & sensitivities

- None known

## References

- [Traditional book page format](https://gwh.pku.edu.cn/info/1159/1203.htm) · Peking University ancient books committee · Reference only · Page diagram
- [Qing late imperial printinghouses](https://www.dpm.org.cn/research_talk/251950.html) · Palace Museum · Reference only
