---
id: aesthetics-color-type
name_zh: "随类赋彩"
pinyin: "suí lèi fù cǎi"
name_en: "Color according to type"
category: aesthetics
era: "Six Dynasties painting criticism and later discussion"
region: "China"
primitives: [color, layout]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

One of the Six Laws connects color choice to the type being represented. In an interface, stable color relationships can support repeated categories.

## Visual specification

- Retain one categorical hue per data series and always add a text or shape key.

## Web implementation

- Create a semantic token map keyed by series ID; hold categorical meaning stable across filters and dark mode.
- Measure foreground/background contrast and retain a non-color cue for interactive status.

## Usage

- Suitable for reading pages, lightweight tools or editorial landing pages.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `aesthetics-organize-position`.

## Anti-patterns

- Avoid cycling category colors according to render order.

## Taboos & sensitivities

- None known

## References

- [Apply color according to type](https://www.dpm.org.cn/lemmas/243380.html) · Palace Museum · Reference only
- [Six Laws of painting](https://www.dpm.org.cn/lemmas/243916.html) · Palace Museum · Reference only
- A directly reusable high-resolution image has not been verified for this card.
