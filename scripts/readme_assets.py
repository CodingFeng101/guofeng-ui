"""Generate the README layer diagram (docs/readme/layers-*.svg), Chinese and English.

    python scripts/readme_assets.py

Pure SVG: system fonts, no scripts, no remote assets, so GitHub renders them as-is.
Colours are the kit's ink-theme design values.
"""
import pathlib

out = pathlib.Path(__file__).resolve().parent.parent / "docs" / "readme"
out.mkdir(parents=True, exist_ok=True)

PAPER, INK, MUTED, LINE, SEAL = "#f3ecdd", "#1f1a16", "#6b6258", "#d6cbb5", "#c23a2b"
SERIF = "'Songti SC','STSong','Noto Serif SC','Source Han Serif SC','SimSun',Georgia,serif"
SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif"
MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace"

def svg(w, h, title, desc, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img">\n'
            f'<title>{title}</title><desc>{desc}</desc>\n{body}\n</svg>\n')


# ---------- layers diagram ----------
def layers(lang):
    zh = lang == "zh"
    rows = [  # file, zh desc, en desc, fill, text colour
        ("page", "只写语义变量：var(--accent)、var(--text-2)", "semantic tokens only: var(--accent), var(--text-2)", "#ffffff", INK),
        ("themes/&lt;theme&gt;.css", "六个主题：只改色板、字体、纸纹", "six themes: palette, type and texture only", "#f6e7e3", INK),
        ("guofeng.css", "国风原子：印章、竖排诗、装裱、手卷、纹样、窗景", "Chinese atoms: seals, verse, mounts, scrolls, patterns", "#f6e7e3", INK),
        ("claude-app.css", "应用组件：思考折叠、工具卡、流式、差异（可选）", "app kit: thinking, tool cards, streaming, diff (optional)", "#e9e4da", INK),
        ("claude-base.css", "Claude 层：语义变量、排版、站点组件、动效", "Claude layer: tokens, type, site kit, motion", "#e9e4da", INK),
    ]
    y0, rh, gap = 96, 70, 14
    parts = []
    for i, (f, dz, de, fill, tc) in enumerate(rows):
        y = y0 + i * (rh + gap)
        parts.append(f'<rect x="80" y="{y}" width="800" height="{rh}" rx="14" fill="{fill}" stroke="{LINE}"/>'
                     f'<text x="108" y="{y+44}" font-family="{MONO}" font-size="21" fill="{tc}">{("你的页面" if zh else "your page") if f == "page" else f}</text>'
                     f'<text x="364" y="{y+44}" font-family="{SANS}" font-size="20" fill="{MUTED}">{dz if zh else de}</text>')
    yb = y0 + 3 * (rh + gap)
    yc = y0 + 1 * (rh + gap)

    def bracket(ya, yb2, label, sub, color):
        mid = (ya + yb2) / 2
        return (f'<path d="M900 {ya+8} Q916 {ya+8} 916 {ya+24} L916 {mid-10} Q916 {mid} 930 {mid} Q916 {mid} 916 {mid+10} '
                f'L916 {yb2-24} Q916 {yb2-8} 900 {yb2-8}" fill="none" stroke="{color}" stroke-width="2.5"/>'
                f'<text x="946" y="{mid-4}" font-family="{SERIF}" font-size="28" fill="{color}">{label}</text>'
                f'<text x="946" y="{mid+28}" font-family="{SANS}" font-size="18" fill="{MUTED}">{sub}</text>')
    bot = bracket(yb, yb + 2 * rh + gap, "Claude 打底" if zh else "Claude underneath", "组件、节奏、克制" if zh else "components, rhythm, restraint", INK)
    mid = bracket(yc, yc + 2 * rh + gap, "中国风在上" if zh else "Chinese on top", "换变量，不换组件" if zh else "new tokens, same components", SEAL)
    switch = ('&lt;html data-gf-theme="ink" data-gf-level="tihua" data-mode="light"&gt;')
    body = f"""
<rect width="1200" height="600" rx="24" fill="{PAPER}"/>
<rect x="0.5" y="0.5" width="1199" height="599" rx="24" fill="none" stroke="{LINE}"/>
<text x="80" y="60" font-family="{SERIF}" font-size="28" fill="{INK}">{'五层叠加，后一层只覆盖变量' if zh else 'Five layers — each one only re-maps tokens'}</text>
{''.join(parts)}
{mid}
{bot}
<rect x="80" y="{y0+5*(rh+gap)+4}" width="1040" height="44" rx="10" fill="{INK}"/>
<text x="600" y="{y0+5*(rh+gap)+33}" font-family="{MONO}" font-size="20" fill="{PAPER}" text-anchor="middle">{switch}</text>
"""
    return svg(1200, 600, "Layer diagram", "claude-base, claude-app, guofeng, theme, page", body)


for lang in ("zh", "en"):
    (out / f"layers-{lang}.svg").write_text(layers(lang), encoding="utf-8")
print("wrote", sorted(p.name for p in out.glob("*.svg")))
