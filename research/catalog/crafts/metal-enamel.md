---
id: crafts-metal-enamel
name_zh: "金银器与景泰蓝"
pinyin: "jīn yín qì yǔ jǐng tài lán"
name_en: "Metalwork and cloisonné enamel"
category: crafts
era: "Historical and imperial examples"
region: "China"
primitives: [color, pattern, icon]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: false
---

## Meaning

Metalwork and cloisonné offer distinct material vocabularies. Wire-like divisions between color cells make the latter reproducible as SVG.

**Open verification.** Direct dated gold and silver comparator objects need a separate institutional survey.

## Visual specification

- Use one thin frame system separating closed color cells; use flat polygons for metal edges.

## Web implementation

- Give each closed region a fill token and one shared outline layer. Keep the symbol legible in grayscale.
- Measure foreground/background contrast and retain a non-color cue for interactive status.

## Usage

- Suitable for craft catalogues, material comparisons or conservation explainers.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `crafts-decorated-wares`.

## Anti-patterns

- Avoid calling any gold outline enamelwork.

## Taboos & sensitivities

- None known

## References

- [Chinese Cloisonné](https://www.metmuseum.org/pt/essays/chinese-cloisonne) · Metropolitan Museum of Art · Reference text; check Open Access flags · Illustrated enamelwork
- [The Arts of Ancient China](https://resources.metmuseum.org/resources/metpublications/pdf/The_Arts_of_Ancient_China_The_Metropolitan_Museum_of_Art_Bulletin_v_32_no_2_1973_1974.pdf) · Metropolitan Museum of Art · Reference only · Illustrated objects
- [Vase with diverse glazes](https://www.dpm.org.cn/collection/ceramic/226759.html) · Palace Museum · Reference only · Object photographs
