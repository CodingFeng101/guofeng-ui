---
id: architecture-jiangnan
name_zh: "江南私家园林"
pinyin: "jiāng nán sī jiā yuán lín"
name_en: "Jiangnan private garden"
category: architecture
era: "Historic gardens"
region: "China"
primitives: [layout]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Suzhou classical gardens orchestrate carefully composed views within bounded private space. They support layout models with changing foregrounds and focal points.

## Visual specification

- Alternate open courtyards and narrower transition zones.

## Web implementation

- Compose a three-region narrative with normal vertical scrolling, frame insets, and a clear next-section heading.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for travel collections, cultural maps or guided narratives.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `architecture-frame-view`.

## Anti-patterns

- Avoid making users solve a navigation maze to read basic information.

## Taboos & sensitivities

- None known

## References

- [Classical Gardens of Suzhou](https://whc.unesco.org/en/list/813/) · UNESCO World Heritage Centre · Reference only · Site gallery
- [Three regional garden traditions](https://lhsr.sh.gov.cn/jnylwh/20220627/85ea0ce2a1ac44dab5effe579922fd1b.html) · Shanghai Landscaping and City Appearance Bureau · Reference only · Illustrated examples
