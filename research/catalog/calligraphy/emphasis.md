---
id: calligraphy-emphasis
name_zh: "着重号"
pinyin: "zhuó zhòng hào"
name_en: "Emphasis dots"
category: calligraphy
era: "Modern conventions"
region: "Mainland China and Taiwan"
primitives: [font, layout]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

Emphasis dots follow the conventions of the chosen language and writing direction. They have a different typographic function from period characters.

## Visual specification

- Use compact dots beneath or beside selected characters according to locale and direction.

## Web implementation

- Apply `text-emphasis: filled dot` to `em` only and choose the side using `text-emphasis-position` after locale review.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for editorial headings, annotated specimens or reading controls.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `calligraphy-judou`.

## Anti-patterns

- Avoid applying dots to a full line of body text.

## Taboos & sensitivities

- None known

## References

- [Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/) · W3C Chinese Layout Task Force · W3C document licence
- A directly reusable high-resolution image has not been verified for this card.
