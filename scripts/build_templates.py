"""Inline assets/js/head.js and assets/icons.svg into every template, the showcase and the examples (re-runnable).
Markers: <script>/*HEAD*/</script> or <!--head:start-->…<!--head:end-->, and <!--ICONS--> or <!--icons:start-->…<!--icons:end-->.
Run from the skill root:  python scripts/build_templates.py
"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
head = (root / "assets/js/head.js").read_text(encoding="utf-8")
head_code = re.sub(r"^/\*.*?\*/\s*", "", head, flags=re.S).strip()   # drop the doc comment
icons = (root / "assets/icons.svg").read_text(encoding="utf-8").strip()
icons = re.sub(r"<!--.*?-->\s*", "", icons, count=1, flags=re.S)       # drop the usage comment
for f in sorted((root / "assets/templates").glob("*.html")) + [root / "assets/showcase.html"] + sorted((root / "examples").glob("*/index.html")):
    s = f.read_text(encoding="utf-8")
    h = f"<!--head:start--><script>{head_code}</script><!--head:end-->"
    s = re.sub(r"<!--head:start-->.*?<!--head:end-->", lambda m: h, s, flags=re.S).replace("<script>/*HEAD*/</script>", h)
    i = f"<!--icons:start-->\n{icons}\n<!--icons:end-->"
    s = re.sub(r"<!--icons:start-->.*?<!--icons:end-->", lambda m: i, s, flags=re.S).replace("<!--ICONS-->", i)
    f.write_text(s, encoding="utf-8")
    print("built", f.name)
