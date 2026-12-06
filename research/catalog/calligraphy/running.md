---
id: calligraphy-running
name_zh: "行书"
pinyin: "xíng shū"
name_en: "Running script"
category: calligraphy
era: "Han onward; modern font"
region: "China"
primitives: [font]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Running script preserves more legibility than fully cursive writing while linking and simplifying some strokes. Contemporary fonts can approximate its energy.

## Visual specification

- Use a single handwritten line that allows visible transitions between strokes.

## Web implementation

- Subset Zhi Mang Xing to one campaign headline, with `font-display:swap` and a readable fallback.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for editorial headings, annotated specimens or reading controls.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `calligraphy-cursive`.

## Anti-patterns

- Avoid running script in error states and dense menu lists.

## Taboos & sensitivities

- None known

## References

- [Chinese Calligraphy](https://www.metmuseum.org/it/essays/chinese-calligraphy) · Metropolitan Museum of Art · Reference text; flagged Open Access images CC0 · Illustrated examples
- [Zhi Mang Xing upstream package metadata](https://api.github.com/repos/google/fonts/contents/ofl/zhimangxing) · Google Fonts / Project Authors · SIL OFL 1.1 font
