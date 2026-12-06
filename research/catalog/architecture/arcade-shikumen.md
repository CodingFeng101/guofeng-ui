---
id: architecture-arcade-shikumen
name_zh: "骑楼与石库门"
pinyin: "qí lóu yǔ shí kù mén"
name_en: "Arcaded street and Shikumen gateway"
category: architecture
era: "Modern historical commercial and residential streets"
region: "China"
primitives: [layout, border]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

Arcades sustain pedestrian passage under a built edge. Shikumen evokes a courtyard threshold via its distinct doorway rather than a covered commercial street.

## Visual specification

- Use repeated open bays for an arcade and one deep rectangular title threshold for Shikumen.

## Web implementation

- Set a `repeat(auto-fit,minmax(12rem,1fr))` arcade gallery; use a single no-motion gateway frame for a short intro.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for travel collections, cultural maps or guided narratives.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `modern-shanghai-deco`.

## Anti-patterns

- Avoid assigning the Guangzhou technical guide to Shanghai housing construction.

## Taboos & sensitivities

- None known

## References

- [Shanghai Shikumen](https://mzj.sh.gov.cn/lnb-wsws/20200518/MZ_LNB12_10574.html) · Shanghai Civil Affairs Bureau · Reference only · Local examples where supplied
- [Guangzhou conservation guide](https://zfcj.gz.gov.cn/attachment/7/7676/7676752/9902046.pdf#page=44) · Guangzhou Housing and Urban-Rural Development Bureau · Reference only · Technical figures
- [Searching for Republican Shanghai letterforms](https://art.sanyau.edu.cn/2015/0705/c1875a240009/page.htm) · Sanya University School of Art · Reference only · Sign specimens are reference only
