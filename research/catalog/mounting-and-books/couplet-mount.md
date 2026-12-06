---
id: mounting-and-books-couplet-mount
name_zh: "对联装裱"
pinyin: "duì lián zhuāng biǎo"
name_en: "Paired hanging couplets"
category: mounting-and-books
era: "Historical and contemporary practice"
region: "China"
primitives: [layout, copy]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

Paired inscriptions are displayed in coordinated vertical strips. Their spatial relationship can cue a shared reading order.

## Visual specification

- Use two equally tall narrow strips around a doorway or centered title.

## Web implementation

- Mark the upper and lower lines explicitly in semantic reading order and use CSS for physical placement, with a stacked mobile view.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-silk-and-spacing`.

## Anti-patterns

- Avoid placing pairs without regard to the intended reading direction.

## Taboos & sensitivities

- None known

## References

- [Painting Formats in East Asian Art](https://www.metmuseum.org/pt/essays/painting-formats-in-east-asian-art) · Metropolitan Museum of Art · Reference text; check object-specific rights · Illustrated scroll, album, fan and screen examples
- [Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/) · W3C Chinese Layout Task Force · W3C document licence
