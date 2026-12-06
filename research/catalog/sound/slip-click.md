---
id: sound-slip-click
name_zh: "竹简碰撞"
pinyin: "zhú jiǎn pèng zhuàng"
name_en: "Bamboo-slip-inspired click"
category: sound
era: "Contemporary synthesis using ancient material reference"
region: "China"
primitives: [sound]
recognizability: 4
implementability: 4
risk: low
tier: 2
verified: true
---

## Meaning

Manuscript slips provide the material association. The preview patch is a synthetic sound design without archaeological acoustic evidence.

## Visual specification

- A dry two-contact sound with little low-frequency sustain.

## Web implementation

- Schedule two 12ms filtered noise bursts 25ms apart, one with lower gain. Pair with opening a catalog leaf if enabled.
- Start audio only after a deliberate user action and retain a mute control.

## Usage

- Suitable for opt-in interaction feedback, instrument glossaries or museum audio demos.
- Fusion 题画 (tí huà) or 长卷 (cháng juǎn). Pair with `sound-drum`.

## Anti-patterns

- Avoid asserting this matches the movement of excavated fragile slips.

## Taboos & sensitivities

- None known

## References

- [Ancient book conservation manual](https://www.nlc.cn/migrated/pcab.nlc.cn/gjbhzs/bm/201412/P020150309516939790893.pdf) · National Library of China · Reference only · Illustrated binding diagrams
- [Web Audio API](https://www.w3.org/TR/webaudio-1.0/) · W3C · W3C document licence
