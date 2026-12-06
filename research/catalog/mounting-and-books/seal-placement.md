---
id: mounting-and-books-seal-placement
name_zh: "引首章与压角章"
pinyin: "yǐn shǒu zhāng yǔ yā jiǎo zhāng"
name_en: "Opening and corner seal placement"
category: mounting-and-books
era: "Historical calligraphy practice"
region: "China"
primitives: [layout, icon]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: false
---

## Meaning

Seals can mark authorship and collecting phases, and placement varies by work. Opening and corner placements offer different compositional balances.

**Open verification.** Object-dependent placement conventions need more comparison.

## Visual specification

- Keep one modest mark near the opening or lower corner outside the reading line.

## Web implementation

- Place via `inset-inline-end` and `inset-block-end`; keep all metadata as live text and support omission at small widths.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-xuanhe-mount`.

## Anti-patterns

- Avoid algorithmic stamping of source artworks.

## Taboos & sensitivities

- None known

## References

- [Chinese Handscrolls](https://www.metmuseum.org/es/essays/chinese-handscrolls) · Metropolitan Museum of Art · Reference text; check object-specific rights · Illustrated handscroll examples
- [Seals in connoisseurship of ancient painting and calligraphy](https://www.shy.sdu.edu.cn/info/1021/1228.htm) · Shandong University Institute of Calligraphy and Painting · Reference only
- [Mastering the Art of Chinese Painting](https://www.metmuseum.org/exhibitions/listings/2010/xie-zhiliu) · Metropolitan Museum of Art · Reference only · Attributed paintings and seals
