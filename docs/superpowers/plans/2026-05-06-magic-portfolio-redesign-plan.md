# Magic Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `E:\Developing\portfolio` as a Magic Portfolio based personal website for 单文杰, with premium minimal visual style, separated internship and education content, three project detail pages, and a deployable preview.

**Architecture:** Replace the current static single-page HTML implementation with a Next.js + Once UI + MDX portfolio based on `once-ui-system/magic-portfolio`. Preserve the current static implementation under `legacy-static/` before introducing the template. Put personal data in template content/config files and put project case studies in MDX so future updates do not require editing large page components.

**Tech Stack:** Next.js, TypeScript, Once UI, MDX, npm, Vercel-first deployment, optional GitHub Pages static-export spike.

---

## Scope And Assumptions

This plan implements the spec at `E:\Developing\portfolio\docs\superpowers\specs\2026-05-06-magic-portfolio-redesign-spec.md`.

Default assumptions:

- Deployment target is Vercel.
- GitHub identity shown on the site is `shanwenjie2333`.
- `LuN3cy` is only a design/reference identity and must not appear in the final site.
- Blog is disabled in version 1.
- Gallery is disabled in version 1 unless project visuals already exist.
- If no resume PDF exists, create a disabled “Resume available on request” state rather than a broken download link.
- Magic Portfolio attribution must be retained because the template license is CC BY-NC 4.0.

## File Structure

Expected final shape after migration:

```text
E:\Developing\portfolio\
  legacy-static\
    index.html
    style.css
    main.js
    scripts\
  docs\
    superpowers\
      specs\
      plans\
  public\
    images\
      projects\
        gage-cover.svg
        paismart-cover.svg
        mydb-cover.svg
      og\
        shan-wenjie-og.svg
    resume\
      shan-wenjie-resume.pdf
  src\
    app\
      about\
      work\
        projects\
          gage.mdx
          paismart.mdx
          mydb.mdx
    resources\
      content.*
      once-ui.config.*
  scripts\
    verify-magic-portfolio.mjs
    check-responsive.mjs
  package.json
  next.config.*
```

Responsibilities:

- `legacy-static/`: backup of the current static version.
- `src/resources/content.*`: personal identity, social links, page copy, work entries, education, skills, and contact.
- `src/resources/once-ui.config.*`: theme, route toggles, visual effects, metadata defaults.
- `src/app/work/projects/*.mdx`: long-form project case studies.
- `public/images/projects/*`: project cover assets.
- `public/images/og/*`: custom Open Graph image.
- `scripts/verify-magic-portfolio.mjs`: static verification for content, links, and forbidden template leftovers.
- `scripts/check-responsive.mjs`: local browser check for desktop/mobile overflow.

## Task 1: Preflight And Backup Current Static Site

**Files:**
- Create: `E:\Developing\portfolio\legacy-static\`
- Move into backup: `E:\Developing\portfolio\index.html`
- Move into backup: `E:\Developing\portfolio\style.css`
- Move into backup: `E:\Developing\portfolio\main.js`
- Move into backup: `E:\Developing\portfolio\scripts\`
- Keep: `E:\Developing\portfolio\docs\`

- [ ] **Step 1: Confirm current working directory**

Run:

```powershell
Set-Location 'E:\Developing\portfolio'
Get-Location
```

Expected:

```text
Path
----
E:\Developing\portfolio
```

- [ ] **Step 2: Record current files before migration**

Run:

```powershell
Get-ChildItem -Force | Select-Object Mode,Length,Name
```

Expected includes:

```text
index.html
style.css
main.js
scripts
docs
```

- [ ] **Step 3: Create the legacy backup directory**

Run:

```powershell
New-Item -ItemType Directory -Force -Path 'E:\Developing\portfolio\legacy-static' | Out-Null
```

Expected: command exits with code `0`.

- [ ] **Step 4: Move current static files into backup**

Run:

```powershell
Move-Item -LiteralPath 'E:\Developing\portfolio\index.html' -Destination 'E:\Developing\portfolio\legacy-static\index.html'
Move-Item -LiteralPath 'E:\Developing\portfolio\style.css' -Destination 'E:\Developing\portfolio\legacy-static\style.css'
Move-Item -LiteralPath 'E:\Developing\portfolio\main.js' -Destination 'E:\Developing\portfolio\legacy-static\main.js'
Move-Item -LiteralPath 'E:\Developing\portfolio\scripts' -Destination 'E:\Developing\portfolio\legacy-static\scripts'
```

Expected: command exits with code `0`.

- [ ] **Step 5: Verify backup exists**

Run:

```powershell
Get-ChildItem -Force 'E:\Developing\portfolio\legacy-static' | Select-Object Name
```

Expected includes:

```text
index.html
style.css
main.js
scripts
```

## Task 2: Bootstrap Magic Portfolio Template

**Files:**
- Create/modify: `E:\Developing\portfolio\package.json`
- Create/modify: `E:\Developing\portfolio\next.config.*`
- Create/modify: `E:\Developing\portfolio\src\`
- Create/modify: `E:\Developing\portfolio\public\`

- [ ] **Step 1: Clone Magic Portfolio outside the working directory**

Run:

```powershell
Set-Location 'E:\Developing'
if (Test-Path 'E:\Developing\magic-portfolio-template') {
  Remove-Item -LiteralPath 'E:\Developing\magic-portfolio-template' -Recurse -Force
}
git clone https://github.com/once-ui-system/magic-portfolio.git 'E:\Developing\magic-portfolio-template'
```

Expected:

```text
Cloning into 'E:\Developing\magic-portfolio-template'...
```

- [ ] **Step 2: Copy template files into portfolio root**

Run:

```powershell
$source = 'E:\Developing\magic-portfolio-template'
$target = 'E:\Developing\portfolio'
$exclude = @('.git', 'README.md', 'LICENSE')
Get-ChildItem -LiteralPath $source -Force | Where-Object { $exclude -notcontains $_.Name } | ForEach-Object {
  Copy-Item -LiteralPath $_.FullName -Destination $target -Recurse -Force
}
```

Expected: command exits with code `0`.

- [ ] **Step 3: Install dependencies**

Run:

```powershell
Set-Location 'E:\Developing\portfolio'
npm install
```

Expected: dependencies install without fatal errors and `package-lock.json` exists.

- [ ] **Step 4: Start the template dev server**

Run:

```powershell
npm run dev
```

Expected:

```text
Local: http://localhost:3000
```

Keep this terminal running only while visually inspecting. Stop it with `Ctrl+C` before continuing with file edits in the same terminal.

- [ ] **Step 5: Confirm template structure**

Run:

```powershell
Get-ChildItem -Recurse -File 'E:\Developing\portfolio\src\resources' | Select-Object FullName
Get-ChildItem -Recurse -File 'E:\Developing\portfolio\src\app\work' | Select-Object FullName
```

Expected: output includes a content/config file under `src\resources` and project files under `src\app\work`.

## Task 3: Add Static Verification For Required Content

**Files:**
- Create: `E:\Developing\portfolio\scripts\verify-magic-portfolio.mjs`
- Modify: `E:\Developing\portfolio\package.json`

- [ ] **Step 1: Create verification script**

Create `E:\Developing\portfolio\scripts\verify-magic-portfolio.mjs` with:

```js
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

function readIfExists(path) {
  return existsSync(path) ? readFileSync(path, "utf8") : "";
}

function collectText(dir) {
  if (!existsSync(dir)) return "";
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => {
      const fullPath = join(entry.parentPath, entry.name);
      return readIfExists(fullPath);
    })
    .join("\n");
}

const srcText = collectText(join(root, "src"));
const publicText = collectText(join(root, "public"));
const allText = `${srcText}\n${publicText}`;

const checks = [
  ["uses personal name", /单文杰|Shan Wenjie|SWJ/.test(allText)],
  ["uses correct positioning", /AI Agent|AgentLoop|RAG|Java 后端|Backend/.test(allText)],
  ["includes internship company", /浙江核新同花顺|同花顺/.test(allText)],
  ["includes Southeast University", /东南大学/.test(allText)],
  ["includes NUIST", /南京信息工程大学/.test(allText)],
  ["includes GAGE", /GAGE/.test(allText)],
  ["includes PaiSmart", /PaiSmart/.test(allText)],
  ["includes MYDB", /MYDB/.test(allText)],
  ["uses correct email", /shanwenjie2333@163\.com/.test(allText)],
  ["uses correct phone", /15962018227/.test(allText)],
  ["uses correct GitHub", /github\.com\/shanwenjie2333/.test(allText)],
  ["does not show LuN3cy", !/LuN3cy/i.test(allText)],
  ["does not keep template person names", !/Lorant|Once UI Demo|Jane Doe|John Doe/i.test(allText)],
  ["does not use skill percentages", !/\b\d{2,3}%/.test(allText)],
  ["does not mention Chart.js", !/chart\.js|echarts|radar/i.test(allText)],
  ["has GAGE MDX page", existsSync(join(root, "src", "app", "work", "projects", "gage.mdx"))],
  ["has PaiSmart MDX page", existsSync(join(root, "src", "app", "work", "projects", "paismart.mdx"))],
  ["has MYDB MDX page", existsSync(join(root, "src", "app", "work", "projects", "mydb.mdx"))]
];

const failed = checks.filter(([, ok]) => !ok);

for (const [name, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
}

if (failed.length > 0) {
  console.error(`\n${failed.length} verification check(s) failed.`);
  process.exit(1);
}

console.log("\nAll Magic Portfolio content checks passed.");
```

- [ ] **Step 2: Run verification and confirm it fails before content migration**

Run:

```powershell
node .\scripts\verify-magic-portfolio.mjs
```

Expected: `FAIL` lines appear because template content still exists.

- [ ] **Step 3: Add npm script**

Modify `E:\Developing\portfolio\package.json` so `scripts` includes:

```json
"verify:content": "node scripts/verify-magic-portfolio.mjs"
```

Expected: existing template scripts remain intact.

- [ ] **Step 4: Verify npm script runs**

Run:

```powershell
npm run verify:content
```

Expected: same failing content checks as Step 2.

## Task 4: Configure Site Identity, Routes, Metadata, And License Attribution

**Files:**
- Modify: `E:\Developing\portfolio\src\resources\content.*`
- Modify: `E:\Developing\portfolio\src\resources\once-ui.config.*`
- Modify as needed: `E:\Developing\portfolio\src\app\layout.*`
- Modify as needed: `E:\Developing\portfolio\src\components\Footer.*`

- [ ] **Step 1: Locate content and config files**

Run:

```powershell
Get-ChildItem -Path 'E:\Developing\portfolio\src\resources' -File | Select-Object Name
```

Expected includes a content file and a Once UI config file. Use the actual extensions present in the template.

- [ ] **Step 2: Set global personal identity**

In the template content file under `src\resources`, replace template person/site fields with these values:

```ts
const person = {
  firstName: "文杰",
  lastName: "单",
  name: "单文杰",
  role: "Java 后端 / AI Agent 工程化",
  avatar: "/images/avatar.jpg",
  location: "China",
  languages: ["中文", "English"]
};
```

If the template uses a different schema, preserve the schema and map the values exactly.

- [ ] **Step 3: Set metadata**

Set site metadata fields to:

```ts
const meta = {
  title: "单文杰 | Java 后端 & AI Agent 工程化",
  description: "东南大学硕士在读，同花顺后端与 AI Agent 开发实习生，关注 Java 后端、RAG、AI Agent 执行框架与评测系统。",
  image: "/images/og/shan-wenjie-og.svg"
};
```

Expected: generated pages use this title/description instead of Magic Portfolio defaults.

- [ ] **Step 4: Configure navigation**

Set navigation to exactly:

```ts
const routes = {
  "/": true,
  "/about": true,
  "/work": true,
  "/contact": true,
  "/blog": false,
  "/gallery": false
};
```

If the template does not have `/contact`, either enable the template contact section or implement contact as a section/page using the template's route convention.

- [ ] **Step 5: Keep license attribution**

Ensure the footer or About page contains this attribution:

```tsx
<span>
  Built with Magic Portfolio by Once UI. Adapted for personal non-commercial portfolio use.
</span>
```

Expected: attribution is visible or available in footer/About, satisfying CC BY-NC attribution.

- [ ] **Step 6: Run content verification**

Run:

```powershell
npm run verify:content
```

Expected: route/default-name checks improve, but project MDX checks may still fail until Task 8 creates the three case-study files.

## Task 5: Implement Home Page Content

**Files:**
- Modify: `E:\Developing\portfolio\src\resources\content.*`
- Modify as needed: `E:\Developing\portfolio\src\app\page.*`

- [ ] **Step 1: Set Home hero copy**

In the Home content section, use:

```ts
const home = {
  label: "Home",
  title: "单文杰",
  description: "把 AI Agent 做成稳定、可评测、可维护的工程系统。",
  headline: "Java 后端 / AI Agent 工程化",
  subline: "东南大学硕士在读，同花顺后端与 AI Agent 开发实习生。关注 Java 后端、RAG 应用、Agent 执行框架和评测系统落地，习惯把复杂能力拆成可测试、可扩展、可维护的工程模块。"
};
```

If the template uses separate `intro`, `hero`, or `newsletter` objects, map these values into the equivalent fields and remove newsletter/signup content.

- [ ] **Step 2: Set Home actions**

Use two primary actions:

```ts
const homeActions = [
  {
    label: "View Work",
    href: "/work",
    variant: "primary"
  },
  {
    label: "Contact",
    href: "mailto:shanwenjie2333@163.com",
    variant: "secondary"
  }
];
```

Expected: no broken resume link appears until an actual PDF exists.

- [ ] **Step 3: Add concise capability highlights**

Set highlights to:

```ts
const capabilities = [
  {
    title: "Backend Systems",
    description: "Spring Boot、MySQL、Redis、Kafka 组合业务接口、数据模型、异步任务和缓存链路。"
  },
  {
    title: "AI Agent Engineering",
    description: "AgentLoop、ToolRouter、MCP、Benchmark 和 Evaluation 闭环，强调可配置、可观察和可复现。"
  },
  {
    title: "RAG & Infrastructure",
    description: "Elasticsearch、MinIO、Docker、Spring AI 支撑文档解析、混合检索和知识库问答。"
  }
];
```

- [ ] **Step 4: Run local smoke check**

Run:

```powershell
npm run dev
```

Open `http://localhost:3000`.

Expected:

- Hero shows `单文杰`.
- First screen shows AI Agent engineering positioning.
- No template default author remains.

Stop the dev server after inspection.

## Task 6: Implement About / CV Content

**Files:**
- Modify: `E:\Developing\portfolio\src\resources\content.*`
- Modify as needed: `E:\Developing\portfolio\src\app\about\page.*`

- [ ] **Step 1: Add profile summary**

Use this profile copy:

```ts
const profile = {
  title: "Profile",
  body: [
    "我是单文杰，东南大学电子信息硕士在读，目前在浙江核新同花顺参与后端与 AI Agent 工程化相关实习工作。",
    "我关注 Java 后端、RAG 应用、Agent 执行框架和评测系统落地，偏好把复杂能力拆成清晰模块，并通过配置、日志、测试和评测保证系统可维护。",
    "当前求职方向是后端开发、Java 后端、AI 应用工程化和 AI Agent 工程化。"
  ]
};
```

- [ ] **Step 2: Add internship section before education**

Use:

```ts
const internship = [
  {
    company: "浙江核新同花顺",
    role: "后端开发 / AI Agent 开发实习生",
    time: "2026.01 - 至今",
    description: "参与 GAGE AI Agent 评测框架建设，把智能体评测流程做成可配置、可执行、可复现的工程系统。",
    achievements: [
      "设计 Agent 多轮执行状态机，支持最大轮数限制、自动终止、异常中断和结果回注。",
      "实现工具路由层，统一分发 Docker 沙箱、MCP 服务和本地函数调用。",
      "落地 SWE-bench 等评测链路，覆盖任务执行、补丁生成、测试验证和评分。",
      "使用 YAML 配置驱动评测流水线，降低新增 Benchmark 的接入成本。"
    ]
  }
];
```

- [ ] **Step 3: Add education section after internship**

Use:

```ts
const education = [
  {
    institution: "东南大学",
    degree: "硕士 / 电子信息 / 985",
    time: "2024.09 - 2027.06",
    description: "研究和实践方向聚焦 AI 工程化应用、后端系统设计与智能应用落地。"
  },
  {
    institution: "南京信息工程大学",
    degree: "本科 / 机器人工程 / 双一流",
    time: "2020.09 - 2024.06",
    description: "完成机器人、控制、编程和工程实践相关训练，形成计算机与工程系统基础能力。"
  }
];
```

- [ ] **Step 4: Add skills without percentages**

Use:

```ts
const skills = [
  {
    title: "Backend",
    items: ["Java", "Spring Boot", "MySQL", "Redis", "Kafka"]
  },
  {
    title: "AI Engineering",
    items: ["RAG", "Agent Loop", "MCP", "Evaluation", "Spring AI"]
  },
  {
    title: "Infrastructure",
    items: ["Docker", "Elasticsearch", "MinIO", "Linux", "Git"]
  }
];
```

- [ ] **Step 5: Verify About page content order**

Run:

```powershell
npm run dev
```

Open `http://localhost:3000/about`.

Expected:

- Internship appears before Education.
- No percentage skill bars appear.
- Chinese text is readable and not garbled.

Stop the dev server after inspection.

## Task 7: Implement Work List

**Files:**
- Modify: `E:\Developing\portfolio\src\resources\content.*`
- Modify as needed: `E:\Developing\portfolio\src\app\work\page.*`

- [ ] **Step 1: Define project cards**

Use these three work entries in the template work/project list:

```ts
const work = [
  {
    title: "GAGE",
    slug: "gage",
    type: "Internship Project",
    summary: "面向 SWE-bench、TAU-2、AppWorld 等 Benchmark 的配置驱动 AI Agent 评测平台。",
    image: "/images/projects/gage-cover.svg",
    tags: ["AgentLoop", "ToolRouter", "MCP", "Docker", "YAML", "SWE-bench"]
  },
  {
    title: "PaiSmart",
    slug: "paismart",
    type: "Independent Project",
    summary: "基于 Spring Boot 3.4、Spring AI 和 Elasticsearch 8 的企业级 RAG 智能知识库平台。",
    image: "/images/projects/paismart-cover.svg",
    tags: ["Spring Boot", "Spring AI", "Elasticsearch", "Kafka", "MinIO", "Redis Bitmap"]
  },
  {
    title: "MYDB",
    slug: "mydb",
    type: "Independent Project",
    summary: "从零实现的轻量级关系型数据库，覆盖存储、事务、索引和网络通信。",
    image: "/images/projects/mydb-cover.svg",
    tags: ["Java", "B+ Tree", "WAL", "2PL", "MVCC", "NIO"]
  }
];
```

If the template reads metadata from MDX frontmatter instead of `content.*`, put the same values into each MDX frontmatter in Task 8.

- [ ] **Step 2: Remove template sample projects**

Delete or disable every default project that does not refer to `GAGE`, `PaiSmart`, or `MYDB`.

Run:

```powershell
Select-String -Path 'E:\Developing\portfolio\src\**\*' -Pattern 'Magic Portfolio|Once UI Demo|Lorant|Project 01|Project 02' -CaseSensitive:$false
```

Expected: no result that appears on public pages.

- [ ] **Step 3: Verify Work page**

Run:

```powershell
npm run dev
```

Open `http://localhost:3000/work`.

Expected:

- Exactly three primary project cards.
- Cards show GAGE, PaiSmart, and MYDB.
- No fake demo links are visible.

Stop the dev server after inspection.

## Task 8: Create Project MDX Case Studies

**Files:**
- Create/modify: `E:\Developing\portfolio\src\app\work\projects\gage.mdx`
- Create/modify: `E:\Developing\portfolio\src\app\work\projects\paismart.mdx`
- Create/modify: `E:\Developing\portfolio\src\app\work\projects\mydb.mdx`

- [ ] **Step 1: Create GAGE MDX**

Create `E:\Developing\portfolio\src\app\work\projects\gage.mdx` with:

```mdx
---
title: "GAGE"
summary: "配置驱动的 AI Agent Benchmark 评测平台。"
publishedAt: "2026-05-06"
image: "/images/projects/gage-cover.svg"
tag: "Internship Project"
---

## Overview

GAGE 面向 SWE-bench、TAU-2、AppWorld 等 Benchmark，目标是把 AI Agent 的任务执行、工具调用、补丁生成、测试验证和评分流程做成可配置、可执行、可复现的评测系统。

## My Role

我参与后端与 Agent 工程化开发，重点负责 AgentLoop 状态机、ToolRouter 工具路由、Docker 沙箱隔离和 YAML 配置驱动评测链路相关模块。

## Architecture

- AgentLoop 负责多轮推理、工具调用、结果回注、终止判断和异常中断。
- ToolRouter 统一分发 Docker 沙箱、MCP 服务和本地函数调用。
- Benchmark 配置通过 YAML 描述数据集、任务入口、执行限制和评分流程。
- Runner 负责执行任务并收集测试结果，Evaluator 负责生成结构化评分结果。

## Highlights

- 设计 Agent 多轮执行状态机，支持最大轮数限制、自动终止、异常中断和结果回注。
- 实现工具路由层，降低不同工具提供方接入成本。
- 接入 Docker 沙箱隔离，提升评测任务执行的可控性。
- 使用 YAML 配置驱动评测流水线，降低新增 Benchmark 的接入成本。

## Tech Stack

Python, AgentLoop, MCP, Docker, YAML, SWE-bench

## Outcome

该项目让我系统理解了 AI Agent 从“能调用工具”到“能稳定评测”的工程差距，也强化了我对状态机、隔离执行和评测闭环的设计经验。
```

- [ ] **Step 2: Create PaiSmart MDX**

Create `E:\Developing\portfolio\src\app\work\projects\paismart.mdx` with:

```mdx
---
title: "PaiSmart"
summary: "企业级 RAG 智能知识库平台。"
publishedAt: "2026-05-06"
image: "/images/projects/paismart-cover.svg"
tag: "Independent Project"
---

## Overview

PaiSmart 是基于 Spring Boot 3.4、Spring AI 和 Elasticsearch 8 的企业级 RAG 智能知识库平台，围绕文件上传、文档解析、向量检索、关键词检索、重排和问答生成构建完整链路。

## My Role

我负责后端核心流程设计与实现，包括文件上传、异步解析、检索索引、断点续传状态维护和混合检索链路。

## Architecture

- MinIO 存储原始文件和解析产物。
- Kafka 解耦文件上传与文档解析流程。
- Redis Bitmap 维护大文件断点续传状态。
- Elasticsearch 8 承载 KNN 向量检索和 BM25 关键词检索。
- Rerank 模块对候选片段重新排序后交给大模型生成回答。

## Highlights

- 使用 MinIO + Kafka 拆分上传与解析，避免长任务阻塞主链路。
- 使用 Redis Bitmap 维护大文件分片状态，支持断点续传。
- 构建 KNN + BM25 + Rerank 混合检索，提高问答召回质量。
- 基于 Spring AI 接入模型能力，让 RAG 链路保持工程可维护。

## Tech Stack

Java, Spring Boot 3.4, Spring AI, Elasticsearch 8, Kafka, MinIO, Redis

## Outcome

该项目沉淀了我对 RAG 工程化的理解：检索质量不只取决于模型，还取决于文档处理、索引设计、异步链路和可观测性。
```

- [ ] **Step 3: Create MYDB MDX**

Create `E:\Developing\portfolio\src\app\work\projects\mydb.mdx` with:

```mdx
---
title: "MYDB"
summary: "从零实现的轻量级关系型数据库。"
publishedAt: "2026-05-06"
image: "/images/projects/mydb-cover.svg"
tag: "Independent Project"
---

## Overview

MYDB 是一个从零实现的轻量级关系型数据库项目，覆盖磁盘存储、事务、索引、日志和网络通信等数据库内核核心模块。

## My Role

我独立完成主要模块设计与实现，通过该项目理解数据库系统从 SQL 请求到磁盘持久化之间的关键链路。

## Architecture

- 存储层基于 FileChannel 和 ByteBuffer 实现页式磁盘读写。
- 索引层实现 B+ 树聚簇索引，支持范围查询和主键定位。
- 事务层通过 WAL、2PL 和 MVCC 支持恢复、并发控制和版本隔离。
- 网络层基于 NIO 处理客户端请求与服务端响应。

## Highlights

- 从磁盘页模型出发实现数据存储，理解数据库持久化边界。
- 实现 B+ 树索引，优化查询性能。
- 使用 WAL 支持故障恢复。
- 结合 2PL 和 MVCC 理解事务隔离与并发控制。

## Tech Stack

Java, FileChannel, ByteBuffer, B+ Tree, WAL, 2PL, MVCC, NIO

## Outcome

该项目强化了我对数据库底层机制的理解，也帮助我在后端业务开发中更谨慎地处理索引、事务和并发问题。
```

- [ ] **Step 4: Verify project routes**

Run:

```powershell
npm run dev
```

Open:

```text
http://localhost:3000/work/gage
http://localhost:3000/work/paismart
http://localhost:3000/work/mydb
```

Expected: all three pages render and refresh without local 404.

Stop the dev server after inspection.

## Task 9: Add Project Cover And OG Assets

**Files:**
- Create: `E:\Developing\portfolio\public\images\projects\gage-cover.svg`
- Create: `E:\Developing\portfolio\public\images\projects\paismart-cover.svg`
- Create: `E:\Developing\portfolio\public\images\projects\mydb-cover.svg`
- Create: `E:\Developing\portfolio\public\images\og\shan-wenjie-og.svg`

- [ ] **Step 1: Create asset directories**

Run:

```powershell
New-Item -ItemType Directory -Force -Path 'E:\Developing\portfolio\public\images\projects' | Out-Null
New-Item -ItemType Directory -Force -Path 'E:\Developing\portfolio\public\images\og' | Out-Null
```

Expected: command exits with code `0`.

- [ ] **Step 2: Create GAGE cover SVG**

Create `public\images\projects\gage-cover.svg` with:

```svg
<svg width="1200" height="720" viewBox="0 0 1200 720" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="720" fill="#0E1014"/>
  <rect x="96" y="96" width="1008" height="528" rx="28" fill="#151922" stroke="#313746"/>
  <text x="128" y="166" fill="#8EA0FF" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="700">AI AGENT EVALUATION</text>
  <text x="128" y="270" fill="#F7F7F3" font-family="Inter, Arial, sans-serif" font-size="96" font-weight="900">GAGE</text>
  <text x="128" y="336" fill="#AEB6C5" font-family="Inter, Arial, sans-serif" font-size="30">AgentLoop / ToolRouter / Docker Sandbox</text>
  <path d="M150 456H360M360 456L430 406M360 456L430 506M430 406H680M430 506H680M680 406L750 456M680 506L750 456H1010" stroke="#B7FF5C" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

- [ ] **Step 3: Create PaiSmart cover SVG**

Create `public\images\projects\paismart-cover.svg` with:

```svg
<svg width="1200" height="720" viewBox="0 0 1200 720" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="720" fill="#F7F8F3"/>
  <rect x="96" y="96" width="1008" height="528" rx="28" fill="#FFFFFF" stroke="#D9DED4"/>
  <text x="128" y="166" fill="#315CFF" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="700">ENTERPRISE RAG PLATFORM</text>
  <text x="128" y="270" fill="#101316" font-family="Inter, Arial, sans-serif" font-size="88" font-weight="900">PaiSmart</text>
  <text x="128" y="336" fill="#59616B" font-family="Inter, Arial, sans-serif" font-size="30">Spring AI / Elasticsearch / Kafka / MinIO</text>
  <circle cx="810" cy="442" r="80" fill="#B7FF5C"/>
  <circle cx="930" cy="442" r="80" fill="#101316"/>
  <circle cx="870" cy="332" r="80" fill="#315CFF"/>
  <path d="M810 442L870 332L930 442L810 442Z" stroke="#101316" stroke-width="8"/>
</svg>
```

- [ ] **Step 4: Create MYDB cover SVG**

Create `public\images\projects\mydb-cover.svg` with:

```svg
<svg width="1200" height="720" viewBox="0 0 1200 720" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="720" fill="#111315"/>
  <rect x="96" y="96" width="1008" height="528" rx="28" fill="#F7F8F3"/>
  <text x="128" y="166" fill="#B65D3D" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="700">DATABASE INTERNALS</text>
  <text x="128" y="270" fill="#111315" font-family="Inter, Arial, sans-serif" font-size="96" font-weight="900">MYDB</text>
  <text x="128" y="336" fill="#59616B" font-family="Inter, Arial, sans-serif" font-size="30">B+ Tree / WAL / 2PL / MVCC / NIO</text>
  <rect x="730" y="250" width="300" height="70" rx="10" fill="#111315"/>
  <rect x="680" y="370" width="400" height="70" rx="10" fill="#315CFF"/>
  <rect x="740" y="490" width="280" height="70" rx="10" fill="#B7FF5C"/>
  <path d="M880 320V370M880 440V490" stroke="#111315" stroke-width="8"/>
</svg>
```

- [ ] **Step 5: Create OG SVG**

Create `public\images\og\shan-wenjie-og.svg` with:

```svg
<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#F7F8F3"/>
  <rect x="72" y="72" width="1056" height="486" rx="32" fill="#FFFFFF" stroke="#DADFD5"/>
  <text x="116" y="156" fill="#B65D3D" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="800">PORTFOLIO / BACKEND & AI ENGINEERING</text>
  <text x="116" y="292" fill="#101316" font-family="Inter, Arial, sans-serif" font-size="104" font-weight="900">单文杰</text>
  <text x="116" y="370" fill="#101316" font-family="Inter, Arial, sans-serif" font-size="48" font-weight="800">Java 后端 / AI Agent 工程化</text>
  <text x="116" y="452" fill="#626B76" font-family="Inter, Arial, sans-serif" font-size="30">Reliable AI Agent systems, RAG platforms, and backend services.</text>
  <circle cx="1010" cy="158" r="58" fill="#B7FF5C"/>
</svg>
```

- [ ] **Step 6: Verify assets are reachable**

Run:

```powershell
npm run dev
```

Open:

```text
http://localhost:3000/images/projects/gage-cover.svg
http://localhost:3000/images/og/shan-wenjie-og.svg
```

Expected: SVGs render in browser.

Stop the dev server after inspection.

## Task 10: Contact And Resume Behavior

**Files:**
- Modify: `E:\Developing\portfolio\src\resources\content.*`
- Create directory: `E:\Developing\portfolio\public\resume\`

- [ ] **Step 1: Create resume directory**

Run:

```powershell
New-Item -ItemType Directory -Force -Path 'E:\Developing\portfolio\public\resume' | Out-Null
```

Expected: command exits with code `0`.

- [ ] **Step 2: Check whether resume PDF exists**

Run:

```powershell
Test-Path 'E:\Developing\portfolio\public\resume\shan-wenjie-resume.pdf'
```

Expected: either `True` or `False`.

- [ ] **Step 3: Configure contact links**

Set contact/social links to:

```ts
const social = [
  {
    name: "Email",
    icon: "email",
    link: "mailto:shanwenjie2333@163.com"
  },
  {
    name: "Phone",
    icon: "phone",
    link: "tel:15962018227"
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/shanwenjie2333"
  }
];
```

- [ ] **Step 4: Configure resume action**

If `public\resume\shan-wenjie-resume.pdf` exists, use:

```ts
const resume = {
  label: "Download CV",
  href: "/resume/shan-wenjie-resume.pdf",
  enabled: true
};
```

If it does not exist, use:

```ts
const resume = {
  label: "Resume available on request",
  href: "mailto:shanwenjie2333@163.com",
  enabled: true
};
```

Expected: the site never renders a broken PDF link.

- [ ] **Step 5: Verify contact links**

Run:

```powershell
npm run verify:content
```

Expected: email, phone, and GitHub checks pass.

## Task 11: Disable Blog/Gallery And Remove Template Defaults

**Files:**
- Modify: `E:\Developing\portfolio\src\resources\content.*`
- Modify: `E:\Developing\portfolio\src\resources\once-ui.config.*`
- Delete if safe: template default posts under `E:\Developing\portfolio\src\app\blog\posts\`
- Delete if safe: template default gallery assets under `E:\Developing\portfolio\public\images\gallery\`

- [ ] **Step 1: Disable Blog and Gallery in config**

Set route/page flags to:

```ts
blog: false,
gallery: false
```

Use the actual Magic Portfolio route config structure.

- [ ] **Step 2: Remove default blog posts from public navigation**

If the template has default MDX blog posts, move them to:

```text
E:\Developing\portfolio\legacy-static\template-defaults\blog\
```

Run:

```powershell
New-Item -ItemType Directory -Force -Path 'E:\Developing\portfolio\legacy-static\template-defaults\blog' | Out-Null
if (Test-Path 'E:\Developing\portfolio\src\app\blog\posts') {
  Get-ChildItem 'E:\Developing\portfolio\src\app\blog\posts' -File | ForEach-Object {
    Move-Item -LiteralPath $_.FullName -Destination 'E:\Developing\portfolio\legacy-static\template-defaults\blog'
  }
}
```

Expected: public Blog nav is not visible.

- [ ] **Step 3: Search for template leftovers**

Run:

```powershell
Select-String -Path 'E:\Developing\portfolio\src\**\*','E:\Developing\portfolio\public\**\*' -Pattern 'Lorant|Jane Doe|John Doe|Magic Portfolio Demo|Once UI Demo' -CaseSensitive:$false
```

Expected: no visible public content matches.

- [ ] **Step 4: Run verification**

Run:

```powershell
npm run verify:content
```

Expected: all content checks pass.

## Task 12: Add Responsive Layout Verification

**Files:**
- Create: `E:\Developing\portfolio\scripts\check-responsive.mjs`
- Modify: `E:\Developing\portfolio\package.json`

- [ ] **Step 1: Create responsive verification script**

Create `scripts\check-responsive.mjs` with:

```js
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const tempDir = mkdtempSync(join(tmpdir(), "portfolio-responsive-"));
const reportPath = join(tempDir, "report.html");
const url = process.env.PORTFOLIO_URL || "http://localhost:3000";

const harness = `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><style>body{font-family:Arial;margin:24px}</style></head>
<body>
<script>
const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 1000 }
];
document.body.textContent = JSON.stringify({ url: ${JSON.stringify(url)}, viewports });
</script>
</body>
</html>`;

writeFileSync(reportPath, harness, "utf8");

for (const size of ["390,844", "768,1024", "1440,1000"]) {
  const result = spawnSync(edgePath, [
    "--headless",
    "--disable-gpu",
    "--hide-scrollbars",
    `--window-size=${size}`,
    "--dump-dom",
    url
  ], { encoding: "utf8" });

  if (result.error) throw result.error;
  if (result.status !== 0) {
    console.error(result.stderr);
    rmSync(tempDir, { recursive: true, force: true });
    process.exit(result.status ?? 1);
  }

  if (!result.stdout.includes("单文杰") && !result.stdout.includes("Shan Wenjie")) {
    console.error(`Rendered output for ${size} does not include personal identity.`);
    rmSync(tempDir, { recursive: true, force: true });
    process.exit(1);
  }
}

rmSync(tempDir, { recursive: true, force: true });
console.log("Responsive smoke checks passed for 390, 768, and 1440 widths.");
```

- [ ] **Step 2: Add responsive npm script**

Modify `package.json` scripts:

```json
"verify:responsive": "node scripts/check-responsive.mjs"
```

- [ ] **Step 3: Run responsive check with dev server**

In terminal A:

```powershell
Set-Location 'E:\Developing\portfolio'
npm run dev
```

In terminal B:

```powershell
Set-Location 'E:\Developing\portfolio'
npm run verify:responsive
```

Expected:

```text
Responsive smoke checks passed for 390, 768, and 1440 widths.
```

Stop terminal A after the check.

## Task 13: Build, Lint, And Format

**Files:**
- Modify only if commands reveal config issues: `E:\Developing\portfolio\package.json`
- Modify only if commands reveal type issues: affected `src\` files

- [ ] **Step 1: Run formatter**

Run the formatter command exposed by the template:

```powershell
npm run biome-write
```

If the template does not define `biome-write`, run:

```powershell
npm run format
```

Expected: command exits with code `0`.

- [ ] **Step 2: Run lint**

Run:

```powershell
npm run lint
```

Expected: command exits with code `0`.

- [ ] **Step 3: Run content verification**

Run:

```powershell
npm run verify:content
```

Expected:

```text
All Magic Portfolio content checks passed.
```

- [ ] **Step 4: Run production build**

Run:

```powershell
npm run build
```

Expected: Next.js production build succeeds without route errors.

## Task 14: Visual Review Round 1 - Content Accuracy

**Files:**
- Modify as needed: `E:\Developing\portfolio\src\resources\content.*`
- Modify as needed: `E:\Developing\portfolio\src\app\work\projects\*.mdx`

- [ ] **Step 1: Start dev server**

Run:

```powershell
npm run dev
```

- [ ] **Step 2: Review Home**

Open:

```text
http://localhost:3000
```

Confirm:

- `单文杰` is visible.
- `Java 后端 / AI Agent 工程化` is visible.
- The first screen does not show phone number.
- The first screen does not show long project bullets.

- [ ] **Step 3: Review About**

Open:

```text
http://localhost:3000/about
```

Confirm:

- Internship appears before Education.
- 浙江核新同花顺 section includes four concrete bullets.
- 东南大学 and 南京信息工程大学 are both present.

- [ ] **Step 4: Review Work**

Open:

```text
http://localhost:3000/work
```

Confirm:

- GAGE, PaiSmart, and MYDB are present.
- No default template project remains.

Stop the dev server after inspection.

## Task 15: Visual Review Round 2 - Premium Feel

**Files:**
- Modify as needed: `E:\Developing\portfolio\src\resources\once-ui.config.*`
- Modify as needed: theme/style files provided by Magic Portfolio
- Modify as needed: project cover SVGs

- [ ] **Step 1: Check visual direction against spec**

Open the home page at desktop width and confirm:

- Visual style is minimal and premium.
- Color palette is black/white/gray with at most one accent color.
- No sticker, hand-drawn, candy-color, radar-chart, or skill-bar design remains.
- Cards use Once UI styling instead of custom chunky borders.

- [ ] **Step 2: Adjust theme if page feels too generic**

If the page looks too close to the default demo, tune only theme tokens and content imagery:

```ts
const brandDirection = {
  style: "minimal technical portfolio",
  primaryAccent: "single cold or green accent",
  avoid: ["stickers", "hand-drawn borders", "multi-color gradients", "large decorative animation"]
};
```

Expected: do not add a new UI framework or large custom CSS layer.

- [ ] **Step 3: Re-run build after visual changes**

Run:

```powershell
npm run build
```

Expected: production build succeeds.

## Task 16: Visual Review Round 3 - Mobile, SEO, Accessibility, Deployment Readiness

**Files:**
- Modify as needed: `E:\Developing\portfolio\src\resources\content.*`
- Modify as needed: `E:\Developing\portfolio\src\resources\once-ui.config.*`
- Modify as needed: route/layout files

- [ ] **Step 1: Run responsive smoke check**

Run terminal A:

```powershell
npm run dev
```

Run terminal B:

```powershell
npm run verify:responsive
```

Expected: responsive smoke checks pass.

- [ ] **Step 2: Manual mobile review**

Open browser dev tools or a mobile viewport at `390 x 844`.

Confirm:

- Hero title does not overflow.
- Project cards stack as one column.
- Contact links wrap safely.
- No horizontal scroll appears.

- [ ] **Step 3: Check external link safety**

Run:

```powershell
Select-String -Path 'E:\Developing\portfolio\src\**\*' -Pattern 'target="_blank"' -CaseSensitive:$false
```

For every result, confirm the same element also includes:

```html
rel="noopener noreferrer"
```

- [ ] **Step 4: Check metadata**

Run:

```powershell
npm run build
```

Expected: build output includes successful static/server route generation and no metadata errors.

Stop any running dev server.

## Task 17: Vercel Deployment

**Files:**
- Modify only if needed: `E:\Developing\portfolio\vercel.json`
- Modify only if needed: `E:\Developing\portfolio\next.config.*`

- [ ] **Step 1: Confirm build passes before deployment**

Run:

```powershell
npm run build
```

Expected: build succeeds.

- [ ] **Step 2: Deploy preview using Vercel CLI**

Run:

```powershell
npx vercel
```

Expected:

- Vercel prompts for project setup if not already linked.
- A preview URL is produced.

- [ ] **Step 3: Verify preview routes**

Open the preview URL routes:

```text
/
/about
/work
/work/gage
/work/paismart
/work/mydb
```

Expected: every route loads and refreshes without 404.

- [ ] **Step 4: Deploy production**

Run:

```powershell
npx vercel --prod
```

Expected: production URL is produced.

## Optional Task 18: GitHub Pages Static Export Spike

Run this only if the user says GitHub Pages is required.

**Files:**
- Modify: `E:\Developing\portfolio\next.config.*`
- Create: `E:\Developing\portfolio\.github\workflows\deploy-pages.yml`

- [ ] **Step 1: Try static export config**

In `next.config.*`, add or merge:

```js
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true
  }
};

export default nextConfig;
```

If the template already exports a config object, merge these keys into that object instead of replacing unrelated settings.

- [ ] **Step 2: Run static build**

Run:

```powershell
npm run build
```

Expected: build creates an `out` directory. If build fails because of dynamic OG routes or unsupported Next.js features, stop the GitHub Pages path and return to Vercel.

- [ ] **Step 3: Add GitHub Pages workflow if static export works**

Create `.github\workflows\deploy-pages.yml` with:

```yaml
name: Deploy GitHub Pages

on:
  push:
    branches: ["main"]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 4: Verify GitHub Pages deployed routes**

Expected:

- Home loads.
- Work detail pages refresh without 404.
- Assets load under the correct repository base path.

## Final Verification Checklist

- [ ] `npm run verify:content` passes.
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.
- [ ] `npm run verify:responsive` passes with the dev server running.
- [ ] Home communicates `Java 后端 / AI Agent 工程化` in the first screen.
- [ ] Internship and Education are separated and ordered correctly.
- [ ] Work includes only GAGE, PaiSmart, and MYDB.
- [ ] Every project has a detail page.
- [ ] No `LuN3cy` appears in final content.
- [ ] Magic Portfolio attribution remains visible.
- [ ] Public preview URL loads all routes.

## Self-Review Notes

Spec coverage:

- Content architecture: covered by Tasks 4 to 8.
- Visual direction: covered by Tasks 9, 15, and 16.
- Internship/Education separation: covered by Task 6.
- Project details: covered by Task 8.
- SEO/contact/deploy: covered by Tasks 4, 10, 13, 16, and 17.
- License attribution: covered by Task 4.
- Review rounds: covered by Tasks 14 to 16.

Known execution decision:

- Vercel is the main deployment path. GitHub Pages is intentionally isolated as an optional spike because Magic Portfolio may use Next.js features that do not export cleanly.
