"""Build scripts/promo/film/atoms.html — one Chinese atom per URL hash, big and centred, for close-up shots.

    python scripts/promo/film/build_atoms.py
Open atoms.html#poem, #mount, … ; the hash also picks theme / level / mode.
"""
import pathlib

here = pathlib.Path(__file__).resolve().parent
root = here.parent.parent.parent
icons = (root / "assets" / "icons.svg").read_text(encoding="utf-8")

SCENE = '<svg class="gf-ink-scene" viewBox="0 0 200 200" aria-hidden="true"><use href="#gf-scene-{}"/></svg>'
# id: (theme, level, mode, html)
ATOMS = {
    "poem": ("ink", "changjuan", "light", """
      <div class="row"><span class="gf-seal gf-stamp" data-n="2" style="--size:92px; --delay:1.6s; align-self:end">落成</span>
      <div class="gf-poem" style="--poem-size:112px"><p>一语落成画，</p><p>画成<em>君</em>自改。</p></div></div>"""),
    "mount": ("song", "changjuan", "light", f"""
      <figure class="gf-mount gf-ink-in" style="width:980px"><div class="gf-mount-core" style="aspect-ratio:16/9">{SCENE.format('lake')}</div>
      <figcaption>画心 · 湖山</figcaption></figure>"""),
    "pattern": ("qinghua", "changjuan", "light", """
      <div class="full gf-scene"><div class="gf-pattern" data-pattern="vine" style="--pattern-opacity:.28"></div>
      <div class="gf-border" data-pattern="huiwen" style="position:absolute;left:0;right:0;top:60px"></div>
      <div class="gf-border" data-pattern="huiwen" style="position:absolute;left:0;right:0;bottom:60px"></div>
      <svg class="gf-vessel gf-ink-in" viewBox="0 0 200 200" style="width:520px;height:520px"><use href="#gf-vessel-meiping"/></svg></div>"""),
    "window": ("song", "changjuan", "light", f"""
      <div class="row" style="gap:90px"><div class="gf-window-ring gf-ink-in" style="width:560px"><div class="gf-window" data-shape="moon">{SCENE.format('bamboo')}</div></div>
      <div class="gf-window-ring gf-ink-in" style="width:420px; --i:2"><div class="gf-window" data-shape="begonia">{SCENE.format('pavilion')}</div></div></div>"""),
    "couplet": ("festive", "changjuan", "light", """
      <div class="gf-couplet" style="font-size:44px; width:1100px">
        <p data-side="top">四季长春</p><p data-side="up">天增岁月人增寿</p>
        <div style="display:grid;place-items:center;align-self:center"><span class="gf-doufang gf-stamp" style="--size:300px; --delay:.6s">福</span></div>
        <p data-side="down">春满乾坤福满门</p></div>"""),
    "lantern": ("festive", "changjuan", "light", """
      <div class="row" style="gap:520px; align-items:start; margin-top:-200px">
        <svg class="gf-lantern gf-swing" viewBox="0 0 100 160" style="width:230px"><use href="#gf-lantern"/></svg>
        <svg class="gf-lantern gf-swing" viewBox="0 0 100 160" style="width:230px; --delay:.25s"><use href="#gf-lantern"/></svg></div>
      <svg class="gf-papercut gf-ink-in" viewBox="0 0 200 200" style="--size:360px; position:absolute; bottom:120px"><use href="#gf-papercut"/></svg>"""),
    "zaojing": ("dunhuang", "changjuan", "dark", """
      <svg class="gf-zaojing gf-ink-in" viewBox="0 0 200 200" style="width:760px; height:760px"><use href="#gf-zaojing"/></svg>"""),
    "ribbon": ("dunhuang", "changjuan", "dark", """
      <svg class="gf-ribbon" viewBox="0 0 400 120" style="width:1500px"><use href="#gf-ribbon"/></svg>"""),
    "book": ("ink", "changjuan", "light", """
      <div class="gf-book c-reveal" style="--rows:12; font-size:30px">
        <div class="gf-book-half"><p>山不在高，有仙则名。水不在深，有龙则灵。斯是陋室，惟吾德馨。苔痕上阶绿，草色入帘青。</p></div>
        <div class="gf-book-fold"><span>陋室铭</span><span class="gf-yuwei"></span><span>卷一</span><span style="margin-top:auto">一</span></div>
        <div class="gf-book-half"><p>谈笑有鸿儒，往来无白丁。可以调素琴，阅金经。无丝竹之乱耳，无案牍之劳形。</p></div></div>"""),
    # ⑤ motion
    "spread": ("ink", "changjuan", "light", """
      <section class="full gf-scene gf-ink-spread" style="--x:50%; --y:55%; background:var(--surface-2)">
        <div class="gf-mountains" data-gf-mountains data-seed="4" style="height:60%; top:auto; bottom:0"></div>
        <h2 class="c-display" style="font-size:150px; margin:0; position:relative">墨落成章</h2></section>"""),
    "seal": ("imperial", "changjuan", "light", """
      <span class="gf-seal gf-stamp" data-n="2" style="--size:380px; --delay:.5s">国风</span>"""),
    "scroll": ("ink", "changjuan", "light", """
      <div class="gf-handscroll" style="width:1300px"><div class="gf-handscroll-paper"><div class="gf-scene" style="height:440px; display:grid; place-items:center">
        <div class="gf-mountains" data-gf-mountains data-seed="6"></div>
        <div class="gf-poem" style="--poem-size:64px; position:relative"><p>千里江山入卷来，</p><p>一笔一画皆<em>春</em>色。</p></div></div></div></div>"""),
    "brush": ("ink", "changjuan", "light", """
      <div style="text-align:center"><h2 class="c-display c-reveal" style="font-size:132px; margin:0 0 60px">一笔落成</h2>
      <div class="gf-brush-rule gf-draw" style="--len:1100px; transform:scaleY(3); --delay:.5s; margin:auto"></div></div>"""),
}

css = """
html, body { margin: 0; height: 100%; overflow: hidden; }
.atom { display: none; position: fixed; inset: 0; place-items: center; }
.row { display: flex; align-items: center; gap: 70px; }
.full { position: absolute; inset: 0; display: grid; place-items: center; }
""" + "\n".join(f'[data-atom="{k}"] #{k} {{ display: grid; }}' for k in ATOMS)

head_js = "(function(r){var a=location.hash.slice(1)||'poem',m=%s[a]||['ink','changjuan','light'];r.dataset.atom=a;r.setAttribute('data-gf-theme',m[0]);r.setAttribute('data-gf-level',m[1]);r.setAttribute('data-mode',m[2]);r.setAttribute('data-mode-lock','');})(document.documentElement);" % (
    "{" + ",".join(f"'{k}':['{v[0]}','{v[1]}','{v[2]}']" for k, v in ATOMS.items()) + "}")

themes = "\n".join(f'<link rel="stylesheet" href="../../../assets/css/themes/{t}.css">' for t in ["ink", "song", "qinghua", "festive", "imperial", "dunhuang"])
body = "\n".join(f'<section class="atom" id="{k}">{v[3]}</section>' for k, v in ATOMS.items())
html = f"""<!doctype html>
<!-- generated by build_atoms.py — close-up stage for the promo film -->
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<script>{head_js}</script>
<script src="../../../assets/js/head.js"></script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@300;400;500;700&family=Ma+Shan+Zheng&family=Zhi+Mang+Xing&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css">
<link rel="stylesheet" href="../../../assets/css/claude-base.css">
<link rel="stylesheet" href="../../../assets/css/guofeng.css">
{themes}
<style>{css}</style>
<script src="../../../assets/js/guofeng.js" defer></script>
</head>
<body>
{icons}
{body}
</body>
</html>
"""
(here / "atoms.html").write_text(html, encoding="utf-8")
print("wrote atoms.html with", len(ATOMS), "atoms")
