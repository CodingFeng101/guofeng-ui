---
id: calligraphy-regular
name_zh: "楷书"
pinyin: "kǎi shū"
name_en: "Regular script"
category: calligraphy
era: "Late Han onward"
region: "China"
primitives: [font]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Regular script integrates differentiated strokes within coherent character structure. Digital regular-script fonts offer suitable body or title roles depending on the face.

## Visual specification

- Individually legible strokes, comfortable line spacing and a near-square setting.

## Web implementation

- Use LXGW WenKai for commentary, with a sans fallback for data tables; use Ma Shan Zheng only at title scale.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for editorial headings, annotated specimens or reading controls.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `dynasties-sui-tang`.

## Anti-patterns

- Avoid replacing all high-density controls with a brush face.

## Taboos & sensitivities

- None known

## References

- [Chinese Calligraphy](https://www.metmuseum.org/it/essays/chinese-calligraphy) · Metropolitan Museum of Art · Reference text; flagged Open Access images CC0 · Illustrated examples
- [LXGW WenKai project](https://github.com/lxgw/LxgwWenKai) · LXGW · SIL OFL 1.1 font
- [Ma Shan Zheng upstream package metadata](https://api.github.com/repos/google/fonts/contents/ofl/mashanzheng) · Google Fonts / Project Authors · SIL OFL 1.1 font
