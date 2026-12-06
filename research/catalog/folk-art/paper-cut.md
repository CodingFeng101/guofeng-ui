---
id: folk-art-paper-cut
name_zh: "剪纸"
pinyin: "jiǎn zhǐ"
name_en: "Chinese paper cutting"
category: folk-art
era: "Living tradition"
region: "China"
primitives: [pattern, icon, border]
recognizability: 5
implementability: 5
risk: medium
tier: 1
verified: true
---

## Meaning

Paper-cutting uses contrasting cut and retained areas for varied social and festive practices. Region and individual maker matter.

## Visual specification

- Use connected shapes and bounded voids that would hold together as paper.

## Web implementation

- Draw an SVG with `fill-rule="evenodd"` and test that the silhouette remains legible in one color at 32px.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for workshop pages, local archives or festival education.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `calendar-spring-festival`.

## Anti-patterns

- Avoid erasing functional openings with noise.

## Taboos & sensitivities

- Check use and attribution for community-specific ritual paper cuts.

## References

- [Chinese paper-cut](https://ich.unesco.org/en/RL/chinese-paper-cutting-00219) · UNESCO Intangible Cultural Heritage · Reference only · Community photographs and video
