<h1 align="center">guofeng-ui</h1>

<p align="center">
  <b>Claude 的温润编辑风 × 中国传统美学</b><br>
  给 AI 编码助手的前端风格 skill，也是零构建的 CSS 套件<br>
  <sub>六种主题 · 三档浓度 · 浅色 / 深色 · 四十多种国风元素</sub>
</p>

<p align="center">
  <b>简体中文</b> · <a href="README-en.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/CodingFeng101/guofeng-ui/stargazers"><img src="https://img.shields.io/github/stars/CodingFeng101/guofeng-ui?style=flat-square&labelColor=1f1a16&color=b04530&logo=github&logoColor=f3ecdd&label=Stars" alt="GitHub stars"></a>
  <a href="https://github.com/CodingFeng101/guofeng-ui/actions/workflows/check.yml"><img src="https://img.shields.io/github/actions/workflow/status/CodingFeng101/guofeng-ui/check.yml?branch=main&style=flat-square&labelColor=1f1a16&color=b04530&label=Check" alt="Check"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-b04530?style=flat-square&labelColor=1f1a16&color=b04530" alt="MIT"></a>
  <img src="https://img.shields.io/badge/Claude_Code-Skill-b04530?style=flat-square&labelColor=1f1a16&color=b04530" alt="Claude Code skill">
  <img src="https://img.shields.io/badge/%E4%B8%BB%E9%A2%98-%E6%B0%B4%E5%A2%A8_%C2%B7_%E5%AE%8B%E9%9F%B5_%C2%B7_%E9%9D%92%E8%8A%B1_%C2%B7_%E5%B9%B4%E7%94%BB_%C2%B7_%E5%AE%AB%E5%BB%B7_%C2%B7_%E6%95%A6%E7%85%8C-b04530?style=flat-square&labelColor=1f1a16&color=b04530" alt="六种主题">
  <img src="https://img.shields.io/badge/%E9%9B%B6%E6%9E%84%E5%BB%BA-%E7%BA%AF_HTML_%2B_CSS-b04530?style=flat-square&labelColor=1f1a16&color=b04530" alt="零构建">
</p>

<p align="center">
  <a href="#壹--示例">示例</a> ·
  <a href="#贰--特色">特色</a> ·
  <a href="#叁--项目结构">项目结构</a> ·
  <a href="#肆--安装">安装</a> ·
  <a href="#伍--使用">使用</a> ·
  <a href="#常见问题">常见问题</a> ·
  <a href="#贡献">贡献</a>
</p>

**Claude 的温润编辑风打底**（象牙纸色、衬线标题、几乎无色、慢而软的动效），**中国传统美学叠在上面**（水墨、宋韵、青花、年画、宫廷、敦煌），两者是同一套组件，不是两种皮肤。对 AI 说一句“做一个国风的茶馆官网”，它就按规则选主题、选浓度、套组件，交付前自查。

https://github.com/user-attachments/assets/45320cd7-cd98-4aa2-8159-1ef65ef7dcde

## 壹 · 示例

同一套组件，换主题、换浓度、换深浅色。页面源码在 [`examples/`](examples/) 和 [`assets/templates/`](assets/templates/)。

<p align="center">
  <img src="docs/gallery/landing-dark.png" width="100%" alt="水墨 · 长卷：AI 产品首页（深色）">
  <br><sub><b>水墨 · 长卷</b>：AI 产品首页（深色），应用界面装裱在远山之上</sub>
</p>

<table>
<tr>
<td width="50%"><img src="docs/gallery/dunhuang-dark.png" alt="敦煌 · 长卷：文旅线上展"><br><sub><b>敦煌 · 长卷</b>：文旅线上展</sub></td>
<td width="50%"><img src="docs/gallery/gift-shop-dark.png" alt="宫廷 · 题画：文创礼盒"><br><sub><b>宫廷 · 题画</b>：文创礼盒</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/festival.png" alt="年画 · 长卷：春节活动页"><br><sub><b>年画 · 长卷</b>：春节活动页</sub></td>
<td width="50%"><img src="docs/gallery/writer.png" alt="水墨 · 点墨：AI 写作工作台"><br><sub><b>水墨 · 点墨</b>：AI 写作工作台</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/journal.png" alt="宋韵 · 题画：手艺人博客"><br><sub><b>宋韵 · 题画</b>：手艺人博客</sub></td>
<td width="50%"><img src="docs/gallery/pricing.png" alt="青花 · 题画：SaaS 定价页"><br><sub><b>青花 · 题画</b>：SaaS 定价页</sub></td>
</tr>
</table>

<p align="center">
  <img src="docs/gallery/mobile-landing.png" width="30%" alt="手机：AI 产品首页">
  <img src="docs/gallery/mobile-dunhuang.png" width="30%" alt="手机：敦煌">
  <img src="docs/gallery/mobile-festival.png" width="30%" alt="手机：春节活动">
  <br><sub>375px 手机宽度</sub>
</p>

<details>
<summary><b>更多示例：浅色 / 深色对照、模板页</b></summary>
<br>
<table>
<tr>
<td width="50%"><img src="docs/gallery/landing-desk.png" alt="AI 产品首页：装裱的应用界面"><br><sub>AI 产品首页：装裱的应用界面</sub></td>
<td width="50%"><img src="docs/gallery/dunhuang.png" alt="敦煌，浅色"><br><sub>敦煌，浅色壁画质感</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/gift-shop.png" alt="宫廷，浅色"><br><sub>宫廷，浅色</sub></td>
<td width="50%"><img src="docs/gallery/festival-dark.png" alt="年画，深色"><br><sub>年画，深色</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/writer-dark.png" alt="写作工作台，深色"><br><sub>写作工作台，深色</sub></td>
<td width="50%"><img src="docs/gallery/teahouse-dark.png" alt="水墨 · 题画：茶馆官网"><br><sub>模板 <code>shop.html</code>：茶馆官网（深色）</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/exhibit.png" alt="青花 · 题画：博物馆特展"><br><sub>模板 <code>exhibit.html</code>：博物馆特展</sub></td>
<td width="50%"><img src="docs/gallery/product.png" alt="AI 产品落地页"><br><sub>模板 <code>product.html</code>：AI 产品落地页</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/dashboard.png" alt="电商后台"><br><sub>模板 <code>dashboard.html</code>：电商后台</sub></td>
<td width="50%"><img src="docs/gallery/resume.png" alt="可打印简历"><br><sub>模板 <code>resume.html</code>：可打印简历</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/chat-dark.png" alt="对话界面，深色"><br><sub>示例 <code>chat</code>：对话界面（深色）</sub></td>
<td width="50%"></td>
</tr>
</table>
</details>

## 贰 · 特色

<p align="center">
  <img src="docs/readme/layers-zh.svg" width="100%" alt="五层叠加：claude-base、claude-app、guofeng、主题、你的页面；Claude 打底，中国风在上">
</p>

<table>
<tr>
<td width="50%" valign="top"><b>Claude 打底，中国风在上</b><br>
组件只读语义变量，主题只改变量。换主题就是改 <code>&lt;html&gt;</code> 上一个属性，按钮、表单、对话框一行不动。
</td>
<td width="50%" valign="top"><b>六主题 × 三浓度 × 深浅色</b><br>
水墨、宋韵、青花、年画、宫廷、敦煌；点墨（产品界面）、题画（网站）、长卷（活动页）。不写主题就是纯 Claude 风。
</td>
</tr>
<tr>
<td valign="top"><b>四十多种国风原子</b><br>
印章、竖排诗、装裱、手卷、古籍版式、纹样、园林窗景、器物、对联、斗方、剪纸、藻井、飘带……每个都有用法和禁忌。
</td>
<td valign="top"><b>完整的 Claude 应用组件</b><br>
思考折叠、工具审批卡、流式输出、代码块、差异对比、附件、用量表、@ 提及、模型菜单，做 AI 产品界面开箱即用。
</td>
</tr>
<tr>
<td valign="top"><b>案头动作式的动效</b><br>
墨晕开、印章落下、手卷展开、笔锋划过。每屏一个主角，首屏约 2 秒落定，不循环、无视差，自带 <code>prefers-reduced-motion</code> 退化。
</td>
<td valign="top"><b>写进规则的克制</b><br>
一屏一个主按钮，强调色 ≤ 2 处，印章每区 1 枚，纹样只做底纹。不用龙凤和宗教符号做装饰，避开廉价国潮。
</td>
</tr>
<tr>
<td valign="top"><b>零构建，哪里都能接</b><br>
纯 HTML + CSS 变量 + 两个小脚本。React、Vue、Next.js、Tailwind v4 的接入写法见 <a href="references/frameworks.md"><code>frameworks.md</code></a>。
</td>
<td valign="top"><b>为 AI 写的 skill</b><br>
<code>SKILL.md</code> 告诉助手按页面类型选主题和浓度、按需读文档、交付前过检查单；<code>research/</code> 有 331 张带出处的元素资料卡。
</td>
</tr>
</table>

## 叁 · 项目结构

```text
guofeng-ui/
├── SKILL.md                    给 AI 的总规则与工作流
├── assets/
│   ├── css/
│   │   ├── claude-base.css     Claude 层：语义变量、排版、站点组件、动效
│   │   ├── claude-app.css      应用组件：思考折叠、工具卡、流式、差异、侧栏…
│   │   ├── guofeng.css         国风层：色板、印章、竖排诗、装裱、手卷、纹样、窗景、器物
│   │   └── themes/             ink · song · qinghua · festive · imperial · dunhuang
│   ├── js/
│   │   ├── head.js             页头内联：首帧前设定深浅色
│   │   ├── guofeng.js          入场动效、拆字、印章、远山、纸纹
│   │   └── claude-app.js       对话类交互
│   ├── icons.svg               图标、场景、器物、纹样
│   ├── templates/              6 个可直接改的整页模板
│   └── showcase.html           所有组件 × 主题 × 浓度的展示页
├── references/                 分主题、分组件的规范（AI 按需读取）
├── examples/                   示例页面（README 截图来源）
├── research/                   色彩、纹样、器物等资料卡
├── scripts/                    模板构建、类名表、仓库检查、截图、README 插图、宣传片
└── docs/                       README 截图与插图
```

## 肆 · 安装

**作为 Claude Code skill**（所有项目可用）

```bash
git clone https://github.com/CodingFeng101/guofeng-ui.git ~/.claude/skills/guofeng-ui
```

只给某个项目用，就克隆到项目里的 `.claude/skills/guofeng-ui`。Windows 上 `~` 即 `%USERPROFILE%`，PowerShell 里可写：

```powershell
git clone https://github.com/CodingFeng101/guofeng-ui.git "$env:USERPROFILE\.claude\skills\guofeng-ui"
```

装好后直接说“做一个国风的茶馆官网”“把这个后台改成 Claude 风”，skill 会自动触发。更新用 `git pull`。

skill 运行时只读 `SKILL.md`、`assets/`、`references/`；要新增主题或元素时才查 `research/`。`examples/`、`docs/`、`scripts/` 是示例和维护工具，不影响使用。

**作为普通 CSS 套件**：把 `assets/css/`、`assets/js/`（用到图标时再加 `assets/icons.svg`）复制进项目，按下一节引入。

## 伍 · 使用

```html
<html lang="zh-CN" data-gf-theme="ink" data-gf-level="tihua" data-mode="light">
<head>
  <script>/* 粘贴 assets/js/head.js */</script>
  <link rel="stylesheet" href="css/claude-base.css">
  <link rel="stylesheet" href="css/claude-app.css">   <!-- 仅应用界面需要 -->
  <link rel="stylesheet" href="css/guofeng.css">
  <link rel="stylesheet" href="css/themes/ink.css">
  <script src="js/guofeng.js" defer></script>
</head>
```

```html
<h1 class="c-display" data-words>一笔|落成|一页</h1>
<div class="gf-poem"><p>素纸一页</p><p>墨落成章</p></div>
<span class="gf-seal gf-stamp">国风</span>
<a class="c-btn c-btn-primary" href="#">开始</a>
```

三个开关都在 `<html>` 上：

| 属性 | 取值 |
|---|---|
| `data-gf-theme` | `ink` 水墨 · `song` 宋韵 · `qinghua` 青花 · `festive` 年画 · `imperial` 宫廷 · `dunhuang` 敦煌 · 不写 = 纯 Claude |
| `data-gf-level` | `dianmo` 点墨（产品界面）· `tihua` 题画（网站，默认）· `changjuan` 长卷（活动页）|
| `data-mode` | `light` · `dark` |

<details>
<summary><b>主题怎么选</b></summary>

| 主题 | 适合 |
|---|---|
| 水墨 `ink` | 文学、历史、书法、茶、写作工具（默认） |
| 宋韵 `song` | 陶瓷、手作、学术、清雅的生活方式 |
| 青花 `qinghua` | 博物馆、礼品、想要清爽装饰的品牌 |
| 年画 `festive` | 春节等节庆、开业、庆典 |
| 宫廷 `imperial` | 宫廷与文博品牌、高端礼盒 |
| 敦煌 `dunhuang` | 文旅、丝路、矿物色品牌、博物馆教育 |

年画、宫廷、敦煌味道浓，只在内容需要时用。完整规则见 [`fusion-levels.md`](references/fusion-levels.md)。

</details>

**本地预览**

```bash
python -m http.server 8000 -d assets   # /showcase.html 与 /templates/
python -m http.server 8001             # 仓库根目录：/examples/
```

`showcase.html` 的地址可以带参数，如 `#qinghua/changjuan/dark`。

## 规则摘要

- 一屏一个主按钮（墨色），强调色每屏 ≤ 2 处，印章每区 1 枚。
- 动效只动 `opacity` / `transform`（墨晕效果可加 `filter`），位移 ≤ 40px，支持 `prefers-reduced-motion`。
- 页面 CSS 只用语义变量（`var(--text-2)`、`var(--accent)`），不写裸色值。
- 竖排只用于诗句、标题、题款，≤ 2 列、每列 ≤ 10 字。
- 交付前过一遍 [`checklist.md`](references/checklist.md)。覆盖了哪些风格、哪些不做，见 [COVERAGE.md](COVERAGE.md)。

## 常见问题

**不用 Claude Code 能用吗？** 能。`SKILL.md` 和 `references/` 都是普通 Markdown，可以交给 Cursor、Codex 等其他助手当规则读；不用 AI，也能当 CSS 套件手写页面。

**需要装依赖或构建吗？** 不需要。页面只引用 CSS 和两个小脚本，直接用浏览器打开即可。字体按“开源网字 → 系统字体”排列，离线也能显示，网字的引入写法见 [`fonts.md`](references/fonts.md)。

**能接到 React / Vue / Tailwind 吗？** 能，入口文件放哪、路由切换后怎么重新初始化、Tailwind 变量映射，见 [`frameworks.md`](references/frameworks.md)。

**会不会做成廉价国潮？** 克制写在规则里：强调色和印章限量，纹样只做底纹，龙凤、宗教符号不做装饰，年画、宫廷、敦煌只在内容需要时用。

## 贡献

欢迎新主题、新原子和修正，流程见 [CONTRIBUTING.md](CONTRIBUTING.md)。提交前运行：

```bash
python scripts/build_templates.py && python scripts/classes.py && python scripts/check.py
```

日常检查只需要 Python 3。重新生成截图需要 Node.js 和 Playwright（`npm i -D playwright && npx playwright install chromium`，再运行 `node scripts/screenshots.mjs`）；README 里的分层图用 `python scripts/readme_assets.py` 生成。

## 许可

[MIT](LICENSE)。第三方来源与字体许可见 [NOTICE](NOTICE)，变更记录见 [CHANGELOG.md](CHANGELOG.md)。

觉得有用的话，欢迎点个 ⭐ Star 支持。

> 本项目与 Anthropic 无关联。“Claude”是 Anthropic 的商标，此处仅用于描述启发本项目的视觉风格。
