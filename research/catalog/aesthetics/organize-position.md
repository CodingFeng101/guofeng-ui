---
id: aesthetics-organize-position
name_zh: "经营位置"
pinyin: "jīng yíng wèi zhì"
name_en: "Organizing position"
category: aesthetics
era: "Six Dynasties painting criticism and later discussion"
region: "China"
primitives: [layout]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

This law concerns arranging pictorial components. It can support a clear, testable relationship between focal regions and surrounding material.

## Visual specification

- Place a heading, principal visual and supporting notes on two consistent alignment edges.

## Web implementation

- Use named grid areas and one explicit tab order derived from document structure. Check anchor offsets after reflow.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for reading pages, lightweight tools or editorial landing pages.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `regions-lingnan`.

## Anti-patterns

- Avoid shifting focal areas at each breakpoint without preserving task order.

## Taboos & sensitivities

- None known

## References

- [Six Laws of painting](https://www.dpm.org.cn/lemmas/243916.html) · Palace Museum · Reference only
- A directly reusable high-resolution image has not been verified for this card.
