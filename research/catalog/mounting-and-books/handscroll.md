---
id: mounting-and-books-handscroll
name_zh: "手卷"
pinyin: "shǒu juàn"
name_en: "Handscroll"
category: mounting-and-books
era: "Historical reading format"
region: "China"
primitives: [layout, motion]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

A handscroll is seen a section at a time and can combine painting, titles and colophons. Its viewing logic invites sequential exploration.

## Visual specification

- Use explicit scene widths and a short overview with visible chapter markers.

## Web implementation

- Implement CSS scroll snap in a labeled `dir=rtl` scroll area with previous and next buttons. Preserve line-by-line text and provide a stacked reading view.
- Honor `prefers-reduced-motion` and keep all actions and states available without animation.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `dynasties-yuan`.

## Anti-patterns

- Avoid hijacking vertical wheel movement or hiding the final scene.

## Taboos & sensitivities

- None known

## References

- [Chinese Handscrolls](https://www.metmuseum.org/es/essays/chinese-handscrolls) · Metropolitan Museum of Art · Reference text; check object-specific rights · Illustrated handscroll examples
- [Painting Formats in East Asian Art](https://www.metmuseum.org/pt/essays/painting-formats-in-east-asian-art) · Metropolitan Museum of Art · Reference text; check object-specific rights · Illustrated scroll, album, fan and screen examples
