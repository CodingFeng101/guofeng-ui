"""Repository checks (run in CI and before committing):  python scripts/check.py

1. No raw hex colours in templates and examples (page CSS must use semantic tokens).
2. Every .c-* / .gf-* class used in templates and examples is defined in the kit CSS
   (or in the page's own <style> / css/site.css).
3. Templates contain the inlined head script and icon sprite markers.
4. Every theme file has a matching references/themes/<name>.md, and vice versa.
Exit code 1 if anything fails.
"""
import re, sys, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
errors = []

kit_css = "".join(p.read_text(encoding="utf-8") for p in (root / "assets/css").rglob("*.css"))
kit_classes = set(re.findall(r"\.((?:c|gf)-[a-z0-9-]+)", kit_css))

pages = sorted((root / "assets/templates").glob("*.html")) + sorted((root / "examples").glob("*/index.html"))
for page in pages:
    rel = page.relative_to(root)
    s = page.read_text(encoding="utf-8")
    body = re.sub(r"<!--(head|icons):start-->.*?<!--\1:end-->", "", s, flags=re.S)
    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    body = re.sub(r"/\*.*?\*/", "", body, flags=re.S)

    # 1. raw hex (ignore href="#id", url(#id) and entity-like refs)
    for m in re.finditer(r"(?<![\w&/\"'(=])#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b", body):
        line = body.count("\n", 0, m.start()) + 1
        errors.append(f"{rel}: raw hex #{m.group(1)} (use a semantic token)")

    # 2. unknown classes
    local_css = "".join(re.findall(r"<style[^>]*>(.*?)</style>", s, flags=re.S))
    site = page.parent / "css" / "site.css"
    if site.exists():
        local_css += site.read_text(encoding="utf-8")
    local = set(re.findall(r"\.((?:c|gf)-[a-z0-9-]+)", local_css))
    used = set()
    for attr in re.findall(r'class(?:Name)?="([^"]*)"', body):
        used.update(c for c in attr.split() if re.match(r"^(c|gf)-[a-z0-9-]+$", c))
    for c in sorted(used - kit_classes - local):
        errors.append(f"{rel}: class .{c} is not defined in the kit or the page")

    # 3. inlined assets in templates
    if page.parent.name == "templates":
        for marker in ("<!--head:start-->", "<!--icons:start-->"):
            if marker not in s:
                errors.append(f"{rel}: missing {marker} — run python scripts/build_templates.py")

# 4. theme files <-> theme docs
css_themes = {p.stem for p in (root / "assets/css/themes").glob("*.css")}
doc_themes = {p.stem for p in (root / "references/themes").glob("*.md")}
for t in sorted(css_themes - doc_themes):
    errors.append(f"theme '{t}' has no references/themes/{t}.md")
for t in sorted(doc_themes - css_themes):
    errors.append(f"references/themes/{t}.md has no assets/css/themes/{t}.css")

if errors:
    print("\n".join(errors))
    print(f"\n{len(errors)} problem(s)")
    sys.exit(1)
print(f"ok - {len(pages)} pages, {len(css_themes)} themes, {len(kit_classes)} kit classes")
