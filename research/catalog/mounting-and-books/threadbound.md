---
id: mounting-and-books-threadbound
name_zh: "线装"
pinyin: "xiàn zhuāng"
name_en: "Thread binding"
category: mounting-and-books
era: "Historical book binding"
region: "China"
primitives: [border, layout]
recognizability: 5
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

Thread binding displays stitches along the outer margin. Different editions use different holes and stitching patterns.

## Visual specification

- Use a slim spine, four illustrative attachment points and repeated front-to-back connectors.

## Web implementation

- Draw the thread path with SVG on the cover only, and use logical inset placement for the spine.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-seal-mode`.

## Anti-patterns

- Avoid simulated stitching across a controls panel.

## Taboos & sensitivities

- None known

## References

- [Ancient book conservation manual](https://www.nlc.cn/migrated/pcab.nlc.cn/gjbhzs/bm/201412/P020150309516939790893.pdf) · National Library of China · Reference only · Illustrated binding diagrams
- [Thread-bound book and binding conventions](https://www.nlc.cn/pcab/gjbhzs/sc/20190123_175448.shtml) · National Library of China · Reference only · Collection diagrams and images
