---
id: mounting-and-books-marginalia
name_zh: "眉批与夹注"
pinyin: "méi pī yǔ jiā zhù"
name_en: "Upper-margin notes and interlinear commentary"
category: mounting-and-books
era: "Imperial-era books"
region: "China"
primitives: [layout, copy]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Commentary can sit above the main text or within the line structure. Position distinguishes the note’s function and its relation to the main text.

## Visual specification

- Use a small top note above a wide body field, and distinctly sized paired note lines.

## Web implementation

- Wrap optional notes in `aside` or linked endnotes. On mobile move the note after its referenced paragraph.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `mounting-and-books-bamboo-slips`.

## Anti-patterns

- Avoid forcing small doubled text on low-resolution screens.

## Taboos & sensitivities

- None known

## References

- [Traditional book page format](https://gwh.pku.edu.cn/info/1159/1203.htm) · Peking University ancient books committee · Reference only · Page diagram
