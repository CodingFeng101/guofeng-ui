---
id: literature-couplet
name_zh: "对联"
pinyin: "duì lián"
name_en: "Matched couplet copy"
category: literature
era: "Historic and living practice"
region: "China"
primitives: [copy, layout]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Couplet practice values paired structures and interpretable opposition or correspondence. Display conventions vary by location and setting.

## Visual specification

- Use two visibly matched text lines with stable grammatical structure.

## Web implementation

- Store each line as a separate object and place upper line first in the DOM. Use CSS to align vertical Chinese lines if wanted.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for reader interfaces, newsletters and direct status copy.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `literature-colophon`.

## Anti-patterns

- Avoid asking users to decode a couplet to find the primary CTA.

## Taboos & sensitivities

- None known

## References

- [Couplet customs](https://www.ihchina.cn/project_details/15041/) · China ICH Museum · Reference only
- [Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/) · W3C Chinese Layout Task Force · W3C document licence
- A directly reusable high-resolution image has not been verified for this card.
