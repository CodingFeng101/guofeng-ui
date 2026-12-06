---
id: literature-ui-copy
name_zh: "古典语气与可读文案"
pinyin: "gǔ diǎn yǔ qì yǔ kě dú wén àn"
name_en: "Readable classical tone in interface copy"
category: literature
era: "Contemporary design practice"
region: "China"
primitives: [copy]
recognizability: 5
implementability: 5
risk: low
tier: 1
verified: true
---

## Meaning

Classical rhythm can enrich a heading while task text remains immediately understandable. These examples are original interface copy.

## Visual specification

- Use a short atmospheric title with one literal status line and one action.

## Web implementation

- Button “展开全文” (zhǎn kāi quán wén). Empty state “暂无藏品” (zàn wú cáng pǐn). Error “未能保存，请重试” (wèi néng bǎo cún, qǐng chóng shì). Loading “正在加载藏品” (zhèng zài jiā zài cáng pǐn), with `role="status"` on the async region.
- Check reading order and content reflow at narrow widths and 200% zoom.

## Usage

- Suitable for reader interfaces, newsletters and direct status copy.
- Fusion 点墨 (diǎn mò) or 题画 (tí huà). Pair with `literature-seal-phrase`.

## Anti-patterns

- Avoid evasive metaphors in errors and icon-only submission.

## Taboos & sensitivities

- None known

## References

- [How to Read Chinese Poetry](https://cup.columbia.edu/book/how-to-read-chinese-poetry/9780231511889/) · Zong-qi Cai / Columbia University Press · Reference only
- [Zhao Mengfu works and correspondence](https://www.dpm.org.cn/journal_detail/259923.html) · Palace Museum · Reference only
- A directly reusable high-resolution image has not been verified for this card.
