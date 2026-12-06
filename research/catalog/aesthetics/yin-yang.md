---
id: aesthetics-yin-yang
name_zh: "阴阳"
pinyin: "yīn yáng"
name_en: "Complementary polarity"
category: aesthetics
era: "Classical and later traditions"
region: "China"
primitives: [layout, color]
recognizability: 4
implementability: 4
risk: medium
tier: 2
verified: true
---

## Meaning

Classical texts describe complementary forces. A digital interpretation can use alternating fields with linked hierarchy and equivalent legibility.

## Visual specification

- Use two section palettes that invert weight while preserving one common accent.

## Web implementation

- Define light and dark text/background pairs with separately measured contrast; expose toggle state as text and `aria-pressed`.
- Measure foreground/background contrast and retain a non-color cue for interactive status.

## Usage

- Suitable for reading pages, lightweight tools or editorial landing pages.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `aesthetics-balanced`.

## Anti-patterns

- Avoid replacing all controls with the familiar diagram.

## Taboos & sensitivities

- Use Daoist and other sacred imagery only with context.

## References

- [Official Qing tile color and cosmology research](https://www.dpm.org.cn/Uploads/File/2020/02/19/u5e4cff4ea0a33.pdf#page=3) · Palace Museum Journal · Reference only
- [Dao De Jing](https://ctext.org/dao-de-jing) · Chinese Text Project · Ancient text public domain; edition and website reference only
- A directly reusable high-resolution image has not been verified for this card.
