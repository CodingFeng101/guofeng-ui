---
id: mounting-and-books-hanging-scroll
name_zh: "立轴"
pinyin: "lì zhóu"
name_en: "Hanging scroll"
category: mounting-and-books
era: "Historical display format"
region: "China"
primitives: [layout, border]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

A hanging scroll presents a vertical painting with a surrounding mount. Roller and viewing surface work as part of the object.

## Visual specification

- A centered 2:3 image field surrounded by two quieter vertical bands is a design ratio.

## Web implementation

- Use a `figure` with a grid of three rows and a responsive `aspect-ratio:2/3` for the artwork.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `color-xiangyabai`.

## Anti-patterns

- Avoid mechanically rolling the live article out of view.

## Taboos & sensitivities

- None known

## References

- [Painting Formats in East Asian Art](https://www.metmuseum.org/pt/essays/painting-formats-in-east-asian-art) · Metropolitan Museum of Art · Reference text; check object-specific rights · Illustrated scroll, album, fan and screen examples
- [Care and handling of East Asian paintings on silk and paper](https://resources.metmuseum.org/resources/metpublications/pdf/The_Care_and_Handling_of_Art_Objects_Practices_in_The_Metropolitan_Museum_of_Art_2019.pdf#page=113) · Metropolitan Museum of Art · Reference only · Mounting and storage diagrams
