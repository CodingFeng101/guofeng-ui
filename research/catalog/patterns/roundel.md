---
id: pattern-roundel
name_zh: "团花"
pinyin: "tuán huā"
name_en: "Floral roundel"
category: patterns
era: "Ming and Qing circular designs"
region: "China"
primitives: [pattern, border]
recognizability: 4
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Circular ornaments organize figures and foliage around a center. Textile examples also show roundels built from animals.

## Visual specification

- Use a radial group around a center, with a consistent circular envelope.

## Web implementation

- Define one SVG roundel and repeat in rows with a half-step offset. Make the tile large enough to retain negative space.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for contained borders, small reference swatches or museum captions.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `textiles-yunjin`.

## Anti-patterns

- Avoid placing multiple high-contrast medallions under short labels.

## Taboos & sensitivities

- None known

## References

- [Circular textile with two phoenixes](https://www.metmuseum.org/art/collection/search/69209) · Metropolitan Museum of Art · Reference text; CC0 for flagged Open Access image · Object image
- [Dark-blue eight roundels Kui-dragon robe](https://www.dpm.org.cn/collection/embroider/229546.html) · Palace Museum · Reference only · Textile photographs
