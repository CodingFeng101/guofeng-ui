---
id: mounting-and-books-seal-mode
name_zh: "朱文与白文"
pinyin: "zhū wén yǔ bái wén"
name_en: "Red-letter and white-letter seals"
category: mounting-and-books
era: "Historical seal carving"
region: "China"
primitives: [icon, border]
recognizability: 5
implementability: 5
risk: medium
tier: 2
verified: true
---

## Meaning

Seals use raised and incised configurations to produce contrasting imprint relationships. The final graphic should model the printed impression.

## Visual specification

- Use a red stroke on neutral for one mode and reversed characters cut out of a red field for the other.

## Web implementation

- Draw SVG contact shapes and use a mask for reversed characters. Pair the design with its plain-text reading.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for book readers, catalogue records or collection views.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `mounting-and-books-leisure-seal`.

## Anti-patterns

- Avoid using an imitation official seal to communicate verification.

## Taboos & sensitivities

- Government and certification seals need specific authorization.

## References

- [Seals in connoisseurship of ancient painting and calligraphy](https://www.shy.sdu.edu.cn/info/1021/1228.htm) · Shandong University Institute of Calligraphy and Painting · Reference only
- [Mastering the Art of Chinese Painting](https://www.metmuseum.org/exhibitions/listings/2010/xie-zhiliu) · Metropolitan Museum of Art · Reference only · Attributed paintings and seals
