---
id: calligraphy-judou
name_zh: "句读"
pinyin: "jù dòu"
name_en: "Classical reading stops"
category: calligraphy
era: "Premodern originals; modern transcriptions"
region: "China"
primitives: [font, copy]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: false
---

## Meaning

Premodern manuscripts and editions may lack modern punctuation or carry later reading marks. A digital transcription can expose editorial intervention clearly.

**Open verification.** Source-edition-specific punctuation history remains unverified.

## Visual specification

- Use original text lines and a modern punctuated reading as separate labeled views.

## Web implementation

- Toggle between source transcription and a punctuated edition while leaving page and anchor stable.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for editorial headings, annotated specimens or reading controls.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `calligraphy-woodblock-ming`.

## Anti-patterns

- Avoid silently inventing authorial punctuation.

## Taboos & sensitivities

- None known

## References

- [Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/) · W3C Chinese Layout Task Force · W3C document licence
- [Song printed editions](https://gwh.pku.edu.cn/info/1159/1225.htm) · Peking University ancient books committee · Reference only · Edition images on page
