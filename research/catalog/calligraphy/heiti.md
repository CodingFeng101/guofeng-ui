---
id: calligraphy-heiti
name_zh: "黑体"
pinyin: "hēi tǐ"
name_en: "Hei sans serif"
category: calligraphy
era: "Modern print and digital"
region: "China"
primitives: [font]
recognizability: 5
implementability: 5
risk: low
tier: 2
verified: false
---

## Meaning

Modern Chinese sans faces prioritize low stroke contrast and can support dense interface typography. Noto documents its coordinated CJK design.

**Open verification.** Exact chronology of early Chinese Hei metal type not established here.

## Visual specification

- Uniform strokes at UI size with clearly differentiated weights.

## Web implementation

- Use `font-family: "Noto Sans SC", sans-serif` for controls and pass `lang` for local glyph conventions.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for editorial headings, annotated specimens or reading controls.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `calligraphy-song-print`.

## Anti-patterns

- Avoid fake bold and generic display brush faces in labels.

## Taboos & sensitivities

- None known

## References

- [Noto CJK font project](https://github.com/notofonts/noto-cjk) · Noto / Adobe · SIL OFL 1.1 font
- A directly reusable high-resolution image has not been verified for this card.
