# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the existing three-file static portfolio into a light, hand-drawn professional personal site suitable for a resume link.

**Architecture:** Keep the project as a static site with `index.html`, `style.css`, and `main.js`. Replace the dark glassmorphism system with a warm white hand-drawn design system, split internship and education into separate sections, and keep interactions in vanilla JavaScript.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js built-in modules for static verification, local static server for visual checks.

---

## File Structure

- Modify: `E:\Developing\portfolio\index.html`
  - Owns page content, semantic landmarks, navigation anchors, project cards, internship section, education section, and contact links.
- Modify: `E:\Developing\portfolio\style.css`
  - Owns the full visual redesign: warm palette, hand-drawn cards, sticky notes, sketch underline, responsive layout, and motion reduction.
- Modify: `E:\Developing\portfolio\main.js`
  - Owns only lightweight behavior: scroll reveal, nav active state, mobile nav toggle if needed, and optional project detail expansion.
- Create: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`
  - Static verification script that checks required sections, removed legacy dependencies, accessibility basics, and safety attributes.
- Reference: `E:\Developing\portfolio\portfolio-redesign-spec.md`
  - The approved design specification and three-review record.

This plan assumes `E:\Developing\portfolio` is not a Git repository. Do not run `git commit` in this directory unless the user initializes or points to a repository first.

## Task 1: Add Static Verification Script

**Files:**
- Create: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`

- [ ] **Step 1: Create the scripts directory**

Run:

```powershell
New-Item -ItemType Directory -Force -Path 'E:\Developing\portfolio\scripts' | Out-Null
```

Expected: command exits with code `0`.

- [ ] **Step 2: Add the verification script**

Create `E:\Developing\portfolio\scripts\verify-portfolio.mjs` with:

```javascript
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const html = readFileSync(join(root, "index.html"), "utf8");
const css = readFileSync(join(root, "style.css"), "utf8");
const js = readFileSync(join(root, "main.js"), "utf8");

const checks = [
  ["has home section", /id=["']home["']/.test(html)],
  ["has skills section", /id=["']skills["']/.test(html)],
  ["has internship section", /id=["']internship["']/.test(html)],
  ["has projects section", /id=["']projects["']/.test(html)],
  ["has education section", /id=["']education["']/.test(html)],
  ["has contact section", /id=["']contact["']/.test(html)],
  ["nav links internship", /href=["']#internship["']/.test(html)],
  ["nav links education", /href=["']#education["']/.test(html)],
  ["does not load Chart.js", !/chart\.js|new\s+Chart|skillRadar/i.test(html + js)],
  ["does not use legacy glass-card class", !/glass-card/.test(html)],
  ["does not use legacy bg-glow nodes", !/bg-glow|bg-grid/.test(html)],
  ["does not use skill percentages", !/\b\d{2,3}%/.test(html)],
  ["includes Zhejiang Hexin internship", /浙江核新同花顺/.test(html)],
  ["includes Southeast University", /东南大学/.test(html)],
  ["includes Nanjing University of Information Science and Technology", /南京信息工程大学/.test(html)],
  ["includes GAGE project", /GAGE/.test(html)],
  ["includes PaiSmart project", /PaiSmart/.test(html)],
  ["includes MYDB project", /MYDB/.test(html)],
  ["does not keep GitHub placeholder", !/your-real-profile/.test(html)],
  ["external blank links use noopener", !/target=["']_blank["'](?![^>]*rel=["'][^"']*noopener[^"']*noreferrer)/.test(html)],
  ["supports reduced motion", /prefers-reduced-motion:\s*reduce/.test(css)],
  ["uses warm white theme variable", /--(?:color-)?bg:\s*#FFFDF7/i.test(css)],
  ["main js does not initialize radar", !/initRadar|animateSkillBars/.test(js)]
];

const failed = checks.filter(([, ok]) => !ok);

for (const [name, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
}

if (failed.length > 0) {
  console.error(`\n${failed.length} verification check(s) failed.`);
  process.exit(1);
}

console.log("\nAll portfolio verification checks passed.");
```

- [ ] **Step 3: Run the script before implementation**

Run:

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

Expected: command exits with code `1`. It should fail because the current site still has legacy dark/glass structure and lacks `#internship` / `#education`.

## Task 2: Rebuild HTML Information Architecture

**Files:**
- Modify: `E:\Developing\portfolio\index.html`
- Test: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`

- [ ] **Step 1: Remove legacy dependencies and background nodes**

In `index.html`, remove:

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
<div class="bg-grid"></div>
<div class="bg-glow bg-glow-1"></div>
<div class="bg-glow bg-glow-2"></div>
<div class="bg-glow bg-glow-3"></div>
```

Expected: no `chart.js`, `bg-grid`, or `bg-glow` remains in `index.html`.

- [ ] **Step 2: Replace navigation anchors**

Use this nav structure:

```html
<nav class="site-nav" aria-label="主导航">
  <a class="nav-brand" href="#home" aria-label="回到首页">SWJ</a>
  <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="navLinks">
    <span class="sr-only">打开导航</span>
    <span></span>
    <span></span>
  </button>
  <div class="nav-links" id="navLinks">
    <a href="#skills">能力</a>
    <a href="#internship">实习</a>
    <a href="#projects">项目</a>
    <a href="#education">教育</a>
    <a href="#contact">联系</a>
  </div>
</nav>
```

Expected: the nav no longer links to `#experience`.

- [ ] **Step 3: Replace the hero with the hand-drawn professional direction**

Use this section:

```html
<header class="hero section-shell" id="home">
  <div class="hero-copy reveal">
    <p class="eyebrow">Java 后端 / AI Agent 工程化</p>
    <h1>
      你好，我是
      <span class="sketch-name">单文杰</span>
    </h1>
    <p class="hero-lead">
      东南大学硕士在读，现于同花顺实习。我关注后端系统、RAG 应用、Agent 执行框架，以及把 AI 能力稳定落地到工程系统中。
    </p>
    <div class="hero-actions">
      <a class="button button-primary" href="#projects">查看项目</a>
      <a class="button button-secondary" href="#contact">联系我</a>
    </div>
  </div>
  <div class="hero-board reveal" aria-label="个人能力便签墙">
    <div class="profile-doodle" aria-hidden="true">SWJ</div>
    <div class="sticky-note note-yellow">Java / Spring Boot</div>
    <div class="sticky-note note-blue">AI Agent / RAG</div>
    <div class="sticky-note note-pink">MySQL / Redis / Kafka</div>
    <div class="sticky-note note-mint">Docker / Elasticsearch</div>
    <div class="board-caption">同花顺实习 · 东南大学硕士</div>
  </div>
</header>
```

Expected: the old code-window hero is removed.

- [ ] **Step 4: Replace skills with a three-column capability map**

Use this section:

```html
<section class="section-shell" id="skills">
  <div class="section-heading reveal">
    <span class="section-kicker">01 / Skills</span>
    <h2>能力地图</h2>
    <p>不放虚假的百分比，用工程场景说明我能解决什么问题。</p>
  </div>
  <div class="skill-grid">
    <article class="hand-card reveal">
      <span class="card-icon">J</span>
      <h3>Java 后端开发</h3>
      <p>熟悉 Spring Boot、MySQL、Redis、Kafka 等后端技术栈，能围绕业务场景设计接口、数据流和异步处理链路。</p>
      <div class="tag-row"><span>Spring Boot</span><span>MySQL</span><span>Redis</span><span>Kafka</span></div>
    </article>
    <article class="hand-card reveal">
      <span class="card-icon">AI</span>
      <h3>AI Agent 工程化</h3>
      <p>关注 LLM 推理、工具调用、结果回注和评测闭环，能把 AI 能力接入可维护的工程系统。</p>
      <div class="tag-row"><span>Agent Loop</span><span>RAG</span><span>MCP</span><span>Evaluation</span></div>
    </article>
    <article class="hand-card reveal">
      <span class="card-icon">Ops</span>
      <h3>工程落地能力</h3>
      <p>能处理文档解析、异步任务、容器隔离、检索服务和部署环境中的实际问题。</p>
      <div class="tag-row"><span>Docker</span><span>ES</span><span>Linux</span><span>Git</span></div>
    </article>
  </div>
</section>
```

Expected: no radar chart, canvas, or percentage skill bars remain.

- [ ] **Step 5: Add a separate internship section**

Use this section:

```html
<section class="section-shell internship-section" id="internship">
  <div class="section-heading reveal">
    <span class="section-kicker">02 / Internship</span>
    <h2>实习经历</h2>
    <p>把 AI Agent 评测框架做成可执行的工程系统。</p>
  </div>
  <article class="timeline-card reveal">
    <div class="timeline-date">2026.01 - 至今</div>
    <div class="timeline-content">
      <p class="company">浙江核新同花顺</p>
      <h3>后端开发 / AI Agent 开发实习生</h3>
      <p>参与 GAGE AI Agent 评测框架建设，负责 AgentLoop 状态机、ToolRouter 工具路由、Docker 沙箱隔离等核心模块设计与开发，支持 LLM 推理、工具调用、结果回注和评测打分的自动化闭环。</p>
      <ul class="impact-list">
        <li>设计 Agent 多轮执行状态机，支持最大轮数限制、自动终止和异常中断。</li>
        <li>实现工具路由层，统一分发 Docker 沙箱、MCP 服务和本地函数调用。</li>
        <li>落地 SWE-bench 等评测链路，覆盖任务执行、补丁生成、测试验证和评分。</li>
        <li>使用 YAML 配置驱动评测流水线，降低新增 Benchmark 的接入成本。</li>
      </ul>
    </div>
  </article>
</section>
```

Expected: internship content is not inside an `#experience` section.

- [ ] **Step 6: Replace project cards with directly readable value**

Use this project section shape and repeat the `project-card` article for GAGE, PaiSmart, and MYDB:

```html
<section class="section-shell" id="projects">
  <div class="section-heading reveal">
    <span class="section-kicker">03 / Projects</span>
    <h2>代表项目</h2>
    <p>首页先讲清楚项目价值，详情交互只做补充。</p>
  </div>
  <div class="project-grid">
    <article class="project-card reveal">
      <div class="project-topline">
        <span class="project-mark">G</span>
        <span class="project-type">实习项目</span>
      </div>
      <h3>GAGE</h3>
      <p class="project-summary">面向 SWE-bench、TAU-2、AppWorld 等 Benchmark 的配置驱动 Agent 评测平台。</p>
      <ul class="impact-list">
        <li>设计 AgentLoop 多轮执行状态机。</li>
        <li>实现 ToolRouter 工具路由层。</li>
        <li>接入 Docker 沙箱隔离和评测验证链路。</li>
      </ul>
      <div class="tag-row"><span>Python</span><span>Agent Loop</span><span>MCP</span><span>Docker</span><span>YAML</span></div>
    </article>
    <article class="project-card reveal">
      <div class="project-topline">
        <span class="project-mark">P</span>
        <span class="project-type">独立项目</span>
      </div>
      <h3>PaiSmart</h3>
      <p class="project-summary">基于 Spring Boot 3.4 + Spring AI + Elasticsearch 8 的企业级 RAG 智能知识库平台。</p>
      <ul class="impact-list">
        <li>使用 MinIO + Kafka 解耦文件上传与文档解析流程。</li>
        <li>基于 Redis Bitmap 实现大文件断点续传状态维护。</li>
        <li>构建 KNN + BM25 + Rerank 混合检索链路。</li>
      </ul>
      <div class="tag-row"><span>Spring Boot</span><span>Spring AI</span><span>ES 8</span><span>Kafka</span><span>MinIO</span></div>
    </article>
    <article class="project-card reveal">
      <div class="project-topline">
        <span class="project-mark">D</span>
        <span class="project-type">独立项目</span>
      </div>
      <h3>MYDB</h3>
      <p class="project-summary">从零实现的轻量级关系型数据库，覆盖存储、事务、索引和网络通信。</p>
      <ul class="impact-list">
        <li>基于 FileChannel + ByteBuffer 实现磁盘存储模型。</li>
        <li>实现 B+ 树聚簇索引，优化查询性能。</li>
        <li>使用 WAL、2PL、MVCC 支持事务与并发控制。</li>
      </ul>
      <div class="tag-row"><span>Java</span><span>B+ Tree</span><span>MVCC</span><span>WAL</span><span>NIO</span></div>
    </article>
  </div>
</section>
```

Expected: each project has direct bullet points on the page.

- [ ] **Step 7: Add a separate education section**

Use this section:

```html
<section class="section-shell education-section" id="education">
  <div class="section-heading reveal">
    <span class="section-kicker">04 / Education</span>
    <h2>学校经历</h2>
    <p>从机器人到电子信息，再到 AI 工程化。</p>
  </div>
  <div class="education-grid">
    <article class="education-card reveal">
      <span class="education-date">2024.09 - 2027.06</span>
      <h3>东南大学</h3>
      <p>硕士 · 电子信息 · 985</p>
      <p>研究和实践方向聚焦 AI 工程化应用、后端系统设计与智能应用落地。</p>
    </article>
    <article class="education-card reveal">
      <span class="education-date">2020.09 - 2024.06</span>
      <h3>南京信息工程大学</h3>
      <p>本科 · 机器人工程 · 双一流</p>
      <p>完成机器人、控制、编程和工程实践相关训练，形成计算机与工程系统的基础能力。</p>
    </article>
  </div>
</section>
```

Expected: education content is not inside an internship or experience section.

- [ ] **Step 8: Replace contact section**

Use this section, replacing `https://github.com/your-real-profile` with the real profile before publishing:

```html
<section class="section-shell contact-section" id="contact">
  <div class="section-heading reveal">
    <span class="section-kicker">05 / Contact</span>
    <h2>联系我</h2>
    <p>欢迎通过邮箱、电话或 GitHub 了解更多项目细节。</p>
  </div>
  <div class="contact-grid">
    <a class="contact-card reveal" href="mailto:shanwenjie2333@163.com">
      <span>Email</span>
      <strong>shanwenjie2333@163.com</strong>
    </a>
    <a class="contact-card reveal" href="tel:15962018227">
      <span>Phone</span>
      <strong>15962018227</strong>
    </a>
    <a class="contact-card reveal" href="https://github.com/your-real-profile" target="_blank" rel="noopener noreferrer">
      <span>GitHub</span>
      <strong>查看主页</strong>
    </a>
  </div>
</section>
```

Expected: external link has `rel="noopener noreferrer"` and text remains copyable.

- [ ] **Step 9: Run the static verification**

Run:

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

Expected after Task 2 only: CSS, JS, and GitHub replacement checks may still fail, but section, nav, Chart.js, glass-card, and content checks should pass.

## Task 3: Replace CSS With the Hand-Drawn Visual System

**Files:**
- Modify: `E:\Developing\portfolio\style.css`
- Test: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`

- [ ] **Step 1: Replace root variables and base styles**

Start `style.css` with:

```css
*, *::before, *::after {
  box-sizing: border-box;
}

:root {
  --bg: #FFFDF7;
  --bg-soft: #F8FAFC;
  --ink: #111827;
  --muted: #4B5563;
  --line: #111827;
  --yellow: #FFD166;
  --blue: #8ECAE6;
  --pink: #FFAFCC;
  --mint: #B8F2E6;
  --white: #FFFFFF;
  --shadow: 6px 6px 0 #111827;
  --radius: 14px;
  --font: Inter, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif;
  --mono: "JetBrains Mono", "Cascadia Code", monospace;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: var(--font);
  color: var(--ink);
  background:
    radial-gradient(circle at 12% 18%, rgba(255, 209, 102, 0.22), transparent 24%),
    radial-gradient(circle at 88% 12%, rgba(142, 202, 230, 0.24), transparent 26%),
    var(--bg);
  line-height: 1.6;
}

a {
  color: inherit;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

Expected: old dark variables such as `--surface`, `--border-hover`, and `--glow-blue` are removed.

- [ ] **Step 2: Add layout and nav styles**

Add:

```css
.section-shell {
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
  padding: 88px 0;
}

.site-nav {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: min(1120px, calc(100% - 32px));
  margin: 16px auto 0;
  padding: 12px 16px;
  background: rgba(255, 253, 247, 0.88);
  border: 2px solid var(--line);
  border-radius: 999px;
  box-shadow: 4px 4px 0 var(--line);
  backdrop-filter: blur(12px);
}

.nav-brand {
  font-weight: 900;
  text-decoration: none;
  letter-spacing: 0;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-links a {
  position: relative;
  font-size: 14px;
  font-weight: 800;
  text-decoration: none;
}

.nav-links a::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -6px;
  height: 6px;
  background: var(--yellow);
  border-radius: 999px;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 180ms ease;
  z-index: -1;
}

.nav-links a:hover::after,
.nav-links a.active::after {
  transform: scaleX(1);
}

.nav-toggle {
  display: none;
}
```

Expected: nav looks hand-drawn and no longer uses glassmorphism.

- [ ] **Step 3: Add hero, cards, and note styles**

Add:

```css
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 460px);
  gap: 56px;
  align-items: center;
  min-height: calc(100vh - 92px);
}

.eyebrow,
.section-kicker {
  margin: 0 0 12px;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 800;
}

.hero h1 {
  margin: 0;
  font-size: clamp(44px, 7vw, 88px);
  line-height: 1.03;
  letter-spacing: 0;
}

.sketch-name {
  position: relative;
  display: inline-block;
}

.sketch-name::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 4px;
  height: 14px;
  background: var(--yellow);
  border: 2px solid var(--line);
  border-radius: 999px;
  transform: rotate(-1.5deg);
  z-index: -1;
  animation: sketchDraw 760ms ease both 320ms;
}

.hero-lead {
  max-width: 660px;
  margin: 24px 0 0;
  color: var(--muted);
  font-size: 18px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 32px;
}

.button,
.contact-card {
  border: 2px solid var(--line);
  border-radius: 999px;
  box-shadow: 4px 4px 0 var(--line);
  text-decoration: none;
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 22px;
  font-weight: 900;
}

.button-primary {
  background: var(--yellow);
}

.button-secondary {
  background: var(--white);
}

.button:hover,
.contact-card:hover,
.hand-card:hover,
.project-card:hover,
.education-card:hover {
  transform: translate(-2px, -2px) rotate(-0.4deg);
  box-shadow: 7px 7px 0 var(--line);
}

.hero-board,
.hand-card,
.project-card,
.education-card,
.timeline-card,
.contact-card {
  background: var(--white);
  border: 2px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.hero-board {
  position: relative;
  min-height: 420px;
  padding: 28px;
}

.profile-doodle {
  width: 112px;
  height: 112px;
  display: grid;
  place-items: center;
  border: 3px solid var(--line);
  border-radius: 50%;
  background: var(--mint);
  font-weight: 900;
  font-size: 28px;
}

.sticky-note {
  position: absolute;
  max-width: 180px;
  padding: 14px 16px;
  border: 2px solid var(--line);
  border-radius: 12px;
  box-shadow: 4px 4px 0 var(--line);
  font-weight: 900;
  animation: floatNote 4s ease-in-out infinite;
}

.note-yellow { background: var(--yellow); right: 32px; top: 42px; transform: rotate(2deg); }
.note-blue { background: var(--blue); left: 34px; top: 184px; transform: rotate(-3deg); animation-delay: -1s; }
.note-pink { background: var(--pink); right: 28px; top: 190px; transform: rotate(3deg); animation-delay: -2s; }
.note-mint { background: var(--mint); left: 118px; bottom: 56px; transform: rotate(-1deg); animation-delay: -3s; }

.board-caption {
  position: absolute;
  right: 28px;
  bottom: 24px;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 800;
}
```

Expected: hero has a warm white hand-drawn look and note animations are subtle.

- [ ] **Step 4: Add section, grid, and content card styles**

Add:

```css
.section-heading {
  max-width: 720px;
  margin-bottom: 28px;
}

.section-heading h2 {
  margin: 0;
  font-size: clamp(30px, 4vw, 48px);
  line-height: 1.12;
  letter-spacing: 0;
}

.section-heading p {
  margin: 12px 0 0;
  color: var(--muted);
}

.skill-grid,
.project-grid,
.education-grid,
.contact-grid {
  display: grid;
  gap: 20px;
}

.skill-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.project-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.education-grid,
.contact-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.hand-card,
.project-card,
.education-card,
.contact-card {
  padding: 24px;
}

.card-icon,
.project-mark {
  display: inline-grid;
  place-items: center;
  min-width: 44px;
  height: 44px;
  padding: 0 10px;
  border: 2px solid var(--line);
  border-radius: 12px;
  background: var(--yellow);
  font-weight: 900;
}

.hand-card h3,
.project-card h3,
.education-card h3 {
  margin: 18px 0 8px;
  font-size: 22px;
  line-height: 1.2;
}

.hand-card p,
.project-card p,
.education-card p,
.timeline-card p {
  color: var(--muted);
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.tag-row span {
  padding: 5px 10px;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  background: var(--bg-soft);
  font-size: 12px;
  font-weight: 800;
}

.timeline-card {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 24px;
  padding: 28px;
}

.timeline-date,
.education-date,
.project-type,
.company {
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 900;
  color: var(--muted);
}

.impact-list {
  display: grid;
  gap: 10px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
}

.impact-list li {
  position: relative;
  padding-left: 22px;
}

.impact-list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.72em;
  width: 10px;
  height: 10px;
  border: 2px solid var(--line);
  border-radius: 50%;
  background: var(--yellow);
}

.project-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.project-summary {
  min-height: 78px;
}

.contact-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.contact-card {
  display: grid;
  gap: 6px;
  border-radius: 16px;
  background: var(--white);
}

.contact-card span {
  color: var(--muted);
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 900;
}
```

Expected: all major sections have card styles and responsive-ready grids.

- [ ] **Step 5: Add animations, reveal state, and motion reduction**

Add:

```css
.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 520ms ease, transform 520ms ease;
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

@keyframes sketchDraw {
  from { transform: scaleX(0) rotate(-1.5deg); transform-origin: left; }
  to { transform: scaleX(1) rotate(-1.5deg); transform-origin: left; }
}

@keyframes floatNote {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -6px; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

Expected: `prefers-reduced-motion` exists and animations are lightweight.

- [ ] **Step 6: Add mobile styles**

Add:

```css
@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .hero-board {
    min-height: 360px;
  }

  .skill-grid,
  .project-grid,
  .education-grid,
  .contact-grid,
  .timeline-card {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .section-shell {
    width: min(100% - 28px, 1120px);
    padding: 56px 0;
  }

  .site-nav {
    align-items: flex-start;
    border-radius: 22px;
  }

  .nav-toggle {
    display: inline-grid;
    gap: 4px;
    width: 40px;
    height: 40px;
    place-content: center;
    border: 2px solid var(--line);
    border-radius: 12px;
    background: var(--white);
  }

  .nav-toggle span:not(.sr-only) {
    width: 18px;
    height: 2px;
    background: var(--line);
  }

  .nav-links {
    display: none;
    position: absolute;
    left: 16px;
    right: 16px;
    top: 62px;
    padding: 14px;
    background: var(--white);
    border: 2px solid var(--line);
    border-radius: 16px;
    box-shadow: 4px 4px 0 var(--line);
  }

  .site-nav.nav-open .nav-links {
    display: grid;
  }

  .hero h1 {
    font-size: 42px;
  }

  .sticky-note {
    position: static;
    margin-top: 12px;
    max-width: none;
  }

  .hero-board {
    min-height: auto;
  }

  .board-caption {
    position: static;
    margin-top: 16px;
  }
}
```

Expected: mobile layout stacks sections and nav remains usable.

- [ ] **Step 7: Run static verification**

Run:

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

Expected after Task 3: CSS checks pass. JS checks may still fail until Task 4.

## Task 4: Simplify JavaScript Behavior

**Files:**
- Modify: `E:\Developing\portfolio\main.js`
- Test: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`

- [ ] **Step 1: Replace `main.js` with lightweight interactions**

Replace the file with:

```javascript
function initReveal() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  elements.forEach((element) => observer.observe(element));
}

function initNavToggle() {
  const nav = document.querySelector(".site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelectorAll(".nav-links a");

  if (!nav || !toggle) return;

  function closeNav() {
    nav.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener("click", closeNav);
  });
}

function initActiveNav() {
  const links = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => link.classList.remove("active"));
      const active = links.find((link) => link.getAttribute("href") === `#${entry.target.id}`);
      if (active) active.classList.add("active");
    });
  }, {
    threshold: 0.35
  });

  sections.forEach((section) => observer.observe(section));
}

document.addEventListener("DOMContentLoaded", () => {
  initReveal();
  initNavToggle();
  initActiveNav();
});
```

Expected: no `Chart`, `initRadar`, `animateCounters`, `animateSkillBars`, or modal-only project dependency remains.

- [ ] **Step 2: Run static verification**

Run:

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

Expected: all static checks pass except the GitHub placeholder check if the real GitHub link is not yet known. If the link is unknown, keep the placeholder only in local draft and replace before publishing.

## Task 5: Content and Link Polish

**Files:**
- Modify: `E:\Developing\portfolio\index.html`
- Test: `E:\Developing\portfolio\scripts\verify-portfolio.mjs`

- [ ] **Step 1: Replace the GitHub placeholder**

In `index.html`, replace:

```html
https://github.com/your-real-profile
```

with the actual GitHub profile URL, for example:

```html
https://github.com/shanwenjie2333
```

Expected: no placeholder GitHub URL remains.

- [ ] **Step 2: Check section order in `index.html`**

Confirm the section order is:

```text
#home
#skills
#internship
#projects
#education
#contact
```

Expected: this order matches the story-led structure from the spec.

- [ ] **Step 3: Run static verification**

Run:

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

Expected: all checks pass with exit code `0`.

## Task 6: Visual and Responsive Verification

**Files:**
- Inspect: `E:\Developing\portfolio\index.html`
- Inspect: `E:\Developing\portfolio\style.css`
- Inspect: `E:\Developing\portfolio\main.js`

- [ ] **Step 1: Start a local static server**

Run:

```powershell
cd 'E:\Developing\portfolio'
python -m http.server 4173
```

Expected: server prints that it is serving on port `4173`.

- [ ] **Step 2: Open the page**

Open:

```text
http://localhost:4173
```

Expected desktop checks:

- First viewport clearly shows `单文杰`, `Java 后端`, and `AI Agent 工程化`.
- Page reads as warm white hand-drawn professional style.
- Sticky notes are visible but do not cover hero text.
- Navigation links scroll to the correct sections.
- Internship and education are visibly separate sections.
- Project cards show direct contribution bullets without opening a modal.

- [ ] **Step 3: Check mobile width**

Use a mobile viewport around `390px` width.

Expected mobile checks:

- No text overlaps or clips.
- Navigation toggle opens and closes.
- Sticky notes stack instead of overflowing.
- Project cards and education cards stack in one column.
- Contact cards remain readable and tappable.

- [ ] **Step 4: Stop the local server**

Press:

```text
Ctrl+C
```

Expected: server exits.

## Task 7: Final Quality Review

**Files:**
- Inspect: `E:\Developing\portfolio\portfolio-redesign-spec.md`
- Inspect: `E:\Developing\portfolio\docs\superpowers\plans\2026-05-06-portfolio-redesign-plan.md`
- Inspect: `E:\Developing\portfolio\index.html`
- Inspect: `E:\Developing\portfolio\style.css`
- Inspect: `E:\Developing\portfolio\main.js`

- [ ] **Step 1: Re-run static verification**

Run:

```powershell
cd 'E:\Developing\portfolio'
node .\scripts\verify-portfolio.mjs
```

Expected: exit code `0` and final line:

```text
All portfolio verification checks passed.
```

- [ ] **Step 2: Compare against the spec acceptance criteria**

Check these items manually:

- 首屏一眼能看到“单文杰 / Java 后端 / AI Agent 工程化”
- 整体视觉从暗色科技模板变为浅色手绘专业风
- 实习经历和学校经历完全分开
- 首页不依赖弹窗也能看懂每个项目的核心价值
- 技能展示不再使用百分比
- 手机端没有文字溢出、遮挡和布局错乱
- 动效增强体验，但不影响阅读
- 真实联系方式和 GitHub 链接可点击
- 外链具备 `rel="noopener noreferrer"`
- 关闭或减少系统动效时，页面仍然可以正常阅读

Expected: every item is true before calling the redesign complete.

- [ ] **Step 3: Record the non-Git status**

Run:

```powershell
git -C 'E:\Developing\portfolio' status --short
```

Expected if the directory remains non-Git:

```text
fatal: not a git repository (or any of the parent directories): .git
```

If the user later initializes Git, use normal commits after each task. Until then, report changed files instead of commit hashes.

## Self-Review

Spec coverage:

- Reference video style is covered by Tasks 2 and 3.
- B visual direction is covered by warm hand-drawn CSS in Task 3.
- B motion direction is covered by reveal, sketch underline, floating notes, hover states, and reduced-motion CSS in Task 3.
- B story-led structure is covered by Task 2 section order.
- Internship and education split is covered by Task 2 steps 5 and 7.
- Legacy dark template removal is covered by Task 2 step 1 and Task 3 step 1.
- Static verification is covered by Task 1 and repeated in Tasks 2, 3, 4, 5, and 7.

Placeholder scan:

- No unresolved placeholder markers or unspecified implementation steps are required by this plan.
- The GitHub URL is an explicit publishing input. The implementation step includes a concrete example and requires replacing the placeholder before final verification.

Type and naming consistency:

- Section ids are consistently `home`, `skills`, `internship`, `projects`, `education`, and `contact`.
- CSS classes used in HTML are defined in Task 3.
- JavaScript selectors match classes from Tasks 2 and 3.
