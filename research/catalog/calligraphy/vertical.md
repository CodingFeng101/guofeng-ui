---
id: calligraphy-vertical
name_zh: "竖排"
pinyin: "shù pái"
name_en: "Vertical setting"
category: calligraphy
era: "Traditional and contemporary"
region: "Chinese-reading regions"
primitives: [font, layout]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Chinese vertical setting places characters top to bottom and commonly moves columns from right to left. Mixed script and punctuation cause additional typographic decisions.

## Visual specification

- Confine the vertical rail to a short title or continuous reading panel.

## Web implementation

- Use `writing-mode: vertical-rl; text-orientation: mixed` and supply a horizontal reading preference.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for editorial headings, annotated specimens or reading controls.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `mounting-and-books-couplet-mount`.

## Anti-patterns

- Avoid forcing vertical mode on narrow settings dialogs.

## Taboos & sensitivities

- None known

## References

- [Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/) · W3C Chinese Layout Task Force · W3C document licence
- A directly reusable high-resolution image has not been verified for this card.
