---
id: painting-texture-wash
name_zh: "皴法与渲染"
pinyin: "cūn fǎ yǔ xuàn rǎn"
name_en: "Texture strokes and wash"
category: painting
era: "Historical landscape techniques"
region: "China"
primitives: [pattern, color]
recognizability: 4
implementability: 4
risk: low
tier: 1
verified: true
---

## Meaning

Structured marks indicate surface texture, and wash supports volume or recession. Wang Hui’s landscape catalogue provides comparative examples.

## Visual specification

- Use directional short marks on peaks and a larger, quieter wash behind the peaks.

## Web implementation

- Draw mark groups within slope-shaped SVG clip paths. Use a static gradient for the wash and keep effects off body text.
- Measure foreground/background contrast and retain a non-color cue for interactive status.

## Usage

- Suitable for illustrated editorials, museum labels or reading portals.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `painting-ink-landscape`.

## Anti-patterns

- Avoid mixing unrelated rock strokes uniformly across the whole scene.

## Taboos & sensitivities

- None known

## References

- [The Art of Wang Hui](https://resources.metmuseum.org/resources/metpublications/pdf/Landscapes_Clear_and_Radiant_The_Art_of_Wang_Hui_1632_1717.pdf) · Metropolitan Museum of Art · Reference only · Illustrated painting catalogue
- [Chinese Painting](https://www.metmuseum.org/it/essays/chinese-painting) · Metropolitan Museum of Art · Reference text; check object rights · Illustrated paintings
