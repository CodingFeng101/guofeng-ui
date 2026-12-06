---
id: painting-ink-tones
name_zh: "墨分五色"
pinyin: "mò fēn wǔ sè"
name_en: "Five qualities of ink"
category: painting
era: "Historical ink vocabulary"
region: "China"
primitives: [color, pattern]
recognizability: 4
implementability: 5
risk: low
tier: 2
verified: false
---

## Meaning

A single ink can yield differences in darkness and density. The sequence 焦、浓、重、淡、清 (jiāo, nóng, zhòng, dàn, qīng) is the working vocabulary requested for this card.

**Open verification.** A primary textual source for this exact formulation and order needs verification.

## Visual specification

- A five-step grayscale reference with visible texture only in the deepest two marks.

## Web implementation

- Define five opaque neutral CSS tokens, label the steps, and keep reflowable text outside the demo swatches.
- Measure foreground/background contrast and retain a non-color cue for interactive status.

## Usage

- Suitable for illustrated editorials, museum labels or reading portals.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `painting-texture-wash`.

## Anti-patterns

- Avoid presenting the five roles as measured historic pigment values.

## Taboos & sensitivities

- None known

## References

- [Chinese Painting](https://www.metmuseum.org/it/essays/chinese-painting) · Metropolitan Museum of Art · Reference text; check object rights · Illustrated paintings
