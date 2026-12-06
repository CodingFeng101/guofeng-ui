---
id: aesthetics-blank
name_zh: "留白"
pinyin: "liú bái"
name_en: "Active blank space"
category: aesthetics
era: "Historical painting, modern interpretation"
region: "China"
primitives: [layout]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Unpainted space can organize the relation between forms in a painting. An interface can let emptiness guide attention toward the primary reading task.

## Visual specification

- One dense content block and a contiguous quiet field; avoid small disconnected gaps.

## Web implementation

- Start with a desktop body max of 38em and main-area inline padding of `clamp(1rem, 7vw, 7rem)`. At narrow widths give text the full padded width.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for reading pages, lightweight tools or editorial landing pages.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `dynasties-song`.

## Anti-patterns

- Avoid empty space that hides navigation or pushes the primary action off screen.

## Taboos & sensitivities

- None known

## References

- [Anatomy of a Masterpiece: How to Read Chinese Paintings](https://www.metmuseum.org/exhibitions/listings/2008/anatomy-of-a-masterpiece/photo-gallery) · Metropolitan Museum of Art · Reference only · Illustrated work details
- [Chinese Painting](https://www.metmuseum.org/it/essays/chinese-painting) · Metropolitan Museum of Art · Reference text; check object rights · Illustrated paintings
- [Reading Zong Baihua's A Stroll in Aesthetics](https://news.seu.edu.cn/2009/0821/c5485a49669/page.htm) · Southeast University · Reference only
