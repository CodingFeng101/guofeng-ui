---
id: aesthetics-solid-empty
name_zh: "虚实相生"
pinyin: "xū shí xiāng shēng"
name_en: "Reciprocity of open and dense forms"
category: aesthetics
era: "Historical criticism and modern interpretation"
region: "China"
primitives: [layout, pattern]
recognizability: 5
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

Sparse and dense forms can define each other within a picture. This suggests alternating levels of information detail in an interface.

## Visual specification

- One graphic anchor per screen section; leave low-detail zones adjacent to complex content.

## Web implementation

- Define a 2:1 density contrast with adjacent prompt and detail sections, and make secondary content expandable by keyboard.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for reading pages, lightweight tools or editorial landing pages.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `painting-ink-landscape`.

## Anti-patterns

- Avoid interpreting the open zone as low contrast for required text.

## Taboos & sensitivities

- None known

## References

- [Reading Zong Baihua's A Stroll in Aesthetics](https://news.seu.edu.cn/2009/0821/c5485a49669/page.htm) · Southeast University · Reference only
- [Chinese Painting](https://www.metmuseum.org/it/essays/chinese-painting) · Metropolitan Museum of Art · Reference text; check object rights · Illustrated paintings
