---
id: crafts-red-black-lacquer
name_zh: "朱漆、黑漆与剔红"
pinyin: "zhū qī, hēi qī yǔ tī hóng"
name_en: "Red, black and carved red lacquer"
category: crafts
era: "Historical lacquer work"
region: "China"
primitives: [color, pattern]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: true
---

## Meaning

Colored lacquer creates a continuous surface. Carved applications use multiple layers to retain enough substance for relief.

## Visual specification

- Use fields of dark red or black with two controlled relief heights in a selected area.

## Web implementation

- Use two offset SVG fills for low-cost relief; put text on an opaque matte region.
- Measure foreground/background contrast and retain a non-color cue for interactive status.

## Usage

- Suitable for craft catalogues, material comparisons or conservation explainers.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `crafts-lacquer-inlays`.

## Anti-patterns

- Avoid ubiquitous shiny gradient overlays behind content.

## Taboos & sensitivities

- None known

## References

- [Lacquerware of East Asia](https://www.metmuseum.org/ko/essays/lacquerware-of-east-asia) · Metropolitan Museum of Art · Reference only · Illustrated lacquer objects
- [Red and Black lacquer exhibition](https://www.metmuseum.org/exhibitions/listings/2011/red-and-black) · Metropolitan Museum of Art · Reference only · Lacquer object images
