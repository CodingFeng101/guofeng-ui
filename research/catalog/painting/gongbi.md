---
id: painting-gongbi
name_zh: "工笔花鸟"
pinyin: "gōng bǐ huā niǎo"
name_en: "Detailed bird-and-flower painting"
category: painting
era: "Historical painting tradition"
region: "China"
primitives: [pattern, icon]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

Meticulous treatment separates contour from carefully applied color in many works. The design opportunity is precise separation of layers.

## Visual specification

- Use narrow, continuous outlines and separately drawn feather or petal groups.

## Web implementation

- Build original SVG contour paths with closed fills and scalable strokes under a labeled image.
- Keep decorative geometry out of the accessibility tree and place body text on an opaque region.

## Usage

- Suitable for illustrated editorials, museum labels or reading portals.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `painting-freehand-flowers`.

## Anti-patterns

- Avoid high-frequency detailing at icon size.

## Taboos & sensitivities

- None known

## References

- [Chinese Painting](https://www.metmuseum.org/it/essays/chinese-painting) · Metropolitan Museum of Art · Reference text; check object rights · Illustrated paintings
- [Mastering the Art of Chinese Painting](https://www.metmuseum.org/exhibitions/listings/2010/xie-zhiliu) · Metropolitan Museum of Art · Reference only · Attributed paintings and seals
