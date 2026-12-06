---
id: mounting-and-books-top-bottom
name_zh: "天头与地头"
pinyin: "tiān tóu yǔ dì tóu"
name_en: "Top and bottom mounting zones"
category: mounting-and-books
era: "Historic mount construction"
region: "China"
primitives: [layout]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: false
---

## Meaning

Mount ends establish how a picture relates to its surrounding field. Treat the extra space as part of the visual hierarchy.

**Open verification.** Exact names and ratios should be checked against each mounting subtype.

## Visual specification

- Try 2:1 top-to-bottom blank space as a contemporary composition trial, adjusted to the work.

## Web implementation

- Use CSS grid with minmax rows and reserve the main `figure` for accessible content, leaving mounting paper decorative.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-woodblock-frame`.

## Anti-patterns

- Avoid applying a modern ratio as a universal antique specification.

## Taboos & sensitivities

- None known

## References

- [Care and handling of East Asian paintings on silk and paper](https://resources.metmuseum.org/resources/metpublications/pdf/The_Care_and_Handling_of_Art_Objects_Practices_in_The_Metropolitan_Museum_of_Art_2019.pdf#page=113) · Metropolitan Museum of Art · Reference only · Mounting and storage diagrams
- [Xuanhe mounting](https://www.dpm.org.cn/lemmas/240222.html) · Palace Museum · Reference only
