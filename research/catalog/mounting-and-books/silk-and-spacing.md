---
id: mounting-and-books-silk-and-spacing
name_zh: "隔水与绫边"
pinyin: "gé shuǐ yǔ líng biān"
name_en: "Spacer strips and silk edges"
category: mounting-and-books
era: "Historic mount construction"
region: "China"
primitives: [border, layout]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

Mounting uses distinguishable material zones around artwork. The location and dimensions vary with mounting format.

## Visual specification

- Add quiet side edging and a distinct short transition strip at the artwork boundary.

## Web implementation

- Use grid rows for transition strips and CSS logical borders for edging. Keep adjacent tones perceptually distinct.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-top-bottom`.

## Anti-patterns

- Avoid replacing material identities with glossy bevels.

## Taboos & sensitivities

- None known

## References

- [Xuanhe mounting](https://www.dpm.org.cn/lemmas/240222.html) · Palace Museum · Reference only
- [Care and handling of East Asian paintings on silk and paper](https://resources.metmuseum.org/resources/metpublications/pdf/The_Care_and_Handling_of_Art_Objects_Practices_in_The_Metropolitan_Museum_of_Art_2019.pdf#page=113) · Metropolitan Museum of Art · Reference only · Mounting and storage diagrams
