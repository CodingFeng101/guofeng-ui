---
id: mounting-and-books-xuanhe-mount
name_zh: "宣和装"
pinyin: "xuān hé zhuāng"
name_en: "Xuanhe mounting"
category: mounting-and-books
era: "Northern Song attribution; later practice"
region: "China"
primitives: [layout, border]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

The Palace Museum catalogs a distinctive mounting scheme associated with Xuanhe. The succession of thin transition zones can inform a restrained sidebar.

## Visual specification

- Stack short border zones with contrasting textures on a single perimeter.

## Web implementation

- Use CSS grid rows with separately named tokens and reserve the content rectangle for the work itself.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-seal-placement`.

## Anti-patterns

- Avoid declaring a digital ratio an authentic Xuanhe reproduction.

## Taboos & sensitivities

- None known

## References

- [Xuanhe mounting](https://www.dpm.org.cn/lemmas/240222.html) · Palace Museum · Reference only
- [Care and handling of East Asian paintings on silk and paper](https://resources.metmuseum.org/resources/metpublications/pdf/The_Care_and_Handling_of_Art_Objects_Practices_in_The_Metropolitan_Museum_of_Art_2019.pdf#page=113) · Metropolitan Museum of Art · Reference only · Mounting and storage diagrams
