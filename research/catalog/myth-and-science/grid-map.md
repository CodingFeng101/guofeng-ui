---
id: myth-and-science-grid-map
name_zh: "禹迹图"
pinyin: "yǔ jì tú"
name_en: "Yu Ji Tu gridded map"
category: myth-and-science
era: "Song map tradition"
region: "China"
primitives: [layout, pattern, icon]
recognizability: 4
implementability: 5
risk: medium
tier: 1
verified: true
---

## Meaning

This map preserves a grid-based depiction of rivers and geographic names. Treat the source edition as the unit of attribution.

## Visual specification

- Use a thin square lattice, darker hand-shaped rivers and short labeled places.

## Web implementation

- Use an SVG `pattern` for the grid with independently authored river paths. Mark modern geo overlays clearly.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for educational diagrams, annotated atlases or research exhibitions.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `myth-and-science-lunar-mansions`.

## Anti-patterns

- Avoid assuming coordinates or boundaries are fit for modern navigation.

## Taboos & sensitivities

- Historical borders and labels should be explained in educational context.

## References

- [Yu ji tu, Image 2](https://www.loc.gov/resource/gdcwdl.wdl_03048/?sp=2&st=text) · Library of Congress · Check item rights advisory · Map viewer
