# Tencent Resume Sync Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sync the portfolio with the latest autumn-recruitment resume by adding Tencent FIT/StockBuddy, restoring the financial-memory internship project, removing HiThinking CLI, updating skills, and publishing the new resume.

**Architecture:** Keep the existing Next.js + Once UI + MDX structure. Store profile, internship, education, and skill summaries in `src/resources/content.tsx`; keep each selected project in one MDX file; control ordering in `Projects.tsx`; use the existing content verification script as the regression gate before building and deploying.

**Tech Stack:** Next.js 16, TypeScript, Once UI, MDX, Node.js verification script, Vercel

---

## File Structure

- Modify `src/resources/content.tsx`: homepage copy, Tencent and 同花顺 internship entries, two-category skills, Work metadata.
- Modify `src/components/work/Projects.tsx`: fixed project ordering.
- Create `src/app/work/projects/stockbuddy.mdx`: Tencent StockBuddy case study.
- Create `public/images/projects/stockbuddy-cover.svg`: StockBuddy cover consistent with existing project artwork.
- Create `src/app/work/projects/financial-memory.mdx`: restore the 同花顺 financial-memory case study from the latest resume.
- Create `public/images/projects/financial-memory-cover.svg`: restore its project cover.
- Delete `src/app/work/projects/hithinking-cli.mdx`: remove the project from static route generation.
- Delete `public/images/projects/hithinking-cli-cover.svg`: remove its unused cover.
- Modify `scripts/verify-magic-portfolio.mjs`: enforce the latest resume facts, project set, route source files, and removed HiThinking identity.
- Replace `public/resume/shan-wenjie-resume.pdf`: publish the latest supplied resume.
- Modify `openspec/changes/sync-portfolio-with-resume/*`: align the active specification with the new source of truth.

### Task 1: Add Failing Resume-Alignment Checks

**Files:**
- Modify: `scripts/verify-magic-portfolio.mjs`

- [ ] **Step 1: Replace the current project source list**

Use this list for public-facing project sources:

```js
const publicFacingFiles = [
  "src/resources/content.tsx",
  "src/components/Header.tsx",
  "src/components/ProjectCard.tsx",
  "src/app/about/page.tsx",
  "src/app/work/page.tsx",
  "src/app/work/[slug]/page.tsx",
  "src/utils/formatDate.ts",
  "src/app/work/projects/stockbuddy.mdx",
  "src/app/work/projects/gage.mdx",
  "src/app/work/projects/financial-memory.mdx",
  "src/app/work/projects/ksmart.mdx",
  "src/app/work/projects/mydb.mdx",
];
```

- [ ] **Step 2: Add Tencent and StockBuddy checks**

Add checks that require these exact public facts:

```js
["includes Tencent FIT internship", /腾讯/.test(allText) && /FIT 部门/.test(allText)],
["includes AI Native role", /AI Native 工程师/.test(allText)],
["includes Tencent timeframe", /2026\.06 - 至今/.test(allText)],
["includes StockBuddy", /StockBuddy/.test(allText)],
["StockBuddy includes Cron state machine", /Job\/Run 状态机/.test(allText)],
["StockBuddy includes CAS Claim", /CAS Claim/.test(allText)],
["StockBuddy includes OpenClaw Cron Provider", /OpenClaw Cron Provider/.test(allText)],
["StockBuddy includes append-only checkpoints", /Append-only Checkpoint/.test(allText)],
["StockBuddy includes multi-session WebSocket", /多 Session/.test(allText) && /WebSocket/.test(allText)],
["StockBuddy includes COS file space", /COS/.test(allText) && /用户文件空间/.test(allText)],
```

- [ ] **Step 3: Replace removed-project checks**

Require the resume-aligned financial-memory project and forbid HiThinking CLI:

```js
["includes financial memory service", /金融助手长期记忆服务/.test(allText)],
["financial memory includes prepareTurn", /prepareTurn/.test(allText)],
["financial memory includes commitTurn", /commitTurn/.test(allText)],
["financial memory includes SQLite sidecar", /SQLite sidecar/.test(allText)],
["does not include HiThinking CLI", !/HiThinking CLI|hithinking-cli/.test(allText)],
["has StockBuddy MDX page", existsSync(join(root, "src", "app", "work", "projects", "stockbuddy.mdx"))],
["has Financial Memory MDX page", existsSync(join(root, "src", "app", "work", "projects", "financial-memory.mdx"))],
["does not have HiThinking MDX page", !existsSync(join(root, "src", "app", "work", "projects", "hithinking-cli.mdx"))],
```

- [ ] **Step 4: Run the verification script and confirm failure**

Run:

```powershell
npm run verify:content
```

Expected: FAIL because StockBuddy and the restored financial-memory MDX files do not exist yet, and HiThinking CLI still exists.

- [ ] **Step 5: Commit the failing checks**

```powershell
git add scripts/verify-magic-portfolio.mjs
git commit -m "test: define Tencent resume content requirements"
```

### Task 2: Update Homepage, Internships, And Skills

**Files:**
- Modify: `src/resources/content.tsx`

- [ ] **Step 1: Update homepage positioning**

Keep `person.role` and the page title concise:

```tsx
role: "后端开发",
title: "单文杰 | 后端开发",
```

Replace the homepage description and subline so they identify Tencent as the current internship and cover Java, Go, backend systems, and AI Agent engineering without referring to the resume itself.

- [ ] **Step 2: Add Tencent as the first internship**

Insert this experience before 同花顺:

```tsx
{
  company: "腾讯 · FIT 部门",
  timeframe: "2026.06 - 至今",
  role: "AI Native 工程师",
  achievements: [
    <>StockBuddy：面向腾讯自选股 APP、微证券小程序建设金融助手平台能力，覆盖金融问答、报表/K 线生成与模拟炒股。</>,
    <>负责中心化 Cron 服务设计与建设，基于 Job/Run 状态机、事务与 CAS Claim、多层幂等机制统一任务触发、重试、取消、超时收口及结果投递。</>,
    <>设计 OpenClaw Cron Provider 与 cron-bridge，使 Sandbox Cron 接入中心服务，并通过关闭本地调度、稳定 ID 和失败关闭避免双调度与重复创建。</>,
    <>建设 Agent 生命周期埋点与 Append-only Checkpoint 执行轨迹，支持过程可视化和失败定位，并与业务状态机解耦。</>,
    <>基于 WebSocket、Redis 建设多 Session 对话链路，实现同会话串行、跨会话并行、消息路由、定向投递和多端状态同步。</>,
    <>基于 COS、MySQL 建设用户文件空间与图片上传/回传闭环，并补充回答点赞、点踩反馈能力。</>,
  ],
  images: [],
},
```

- [ ] **Step 3: Update the 同花顺 experience**

Set the timeframe and role to the latest resume:

```tsx
timeframe: "2026.01 - 2026.05",
role: "Agent 开发",
```

Keep concise bullets for both `通用 AI 评测和计量引擎` and `金融助手长期记忆服务`, using only details present in the latest PDF.

- [ ] **Step 4: Update the two skill groups**

Keep exactly two entries:

```tsx
{
  title: "传统后端",
  description: <>具备 Java、Go 服务端开发经验，熟悉 Spring Boot、gRPC、GORM、MySQL、Redis、Kafka、Elasticsearch，具备接口设计、任务调度与工程化落地经验。</>,
  tags: [
    { name: "Java" }, { name: "Go" }, { name: "Spring Boot" },
    { name: "gRPC" }, { name: "GORM" }, { name: "MySQL" },
    { name: "Redis" }, { name: "Kafka" }, { name: "Elasticsearch" },
  ],
  images: [],
},
{
  title: "AI Agent / AI 应用工程化",
  description: <>熟悉 LangChain4j，具备 RAG、Agent Loop、Tool Calling、沙箱执行与 MCP 应用开发经验；使用 Cursor、Claude Code 开发全栈项目，掌握 MCP Server、Agent Skills、Vibe Coding、SDD、Harness Engineering 与 OpenSpec。</>,
  tags: [
    { name: "LangChain4j" }, { name: "RAG" }, { name: "Agent Loop" },
    { name: "Tool Calling" }, { name: "MCP" }, { name: "Cursor" },
    { name: "Claude Code" }, { name: "OpenSpec" },
  ],
  images: [],
},
```

- [ ] **Step 5: Update Work metadata**

Use:

```tsx
description: "展示 StockBuddy、通用 AI 评测和计量引擎、金融助手长期记忆服务、KSmart 和 MYDB 的工程实现。",
```

- [ ] **Step 6: Commit profile changes**

```powershell
git add src/resources/content.tsx
git commit -m "feat: add Tencent internship to portfolio"
```

### Task 3: Add The StockBuddy Case Study

**Files:**
- Create: `src/app/work/projects/stockbuddy.mdx`
- Create: `public/images/projects/stockbuddy-cover.svg`
- Modify: `src/components/work/Projects.tsx`

- [ ] **Step 1: Create StockBuddy MDX frontmatter**

Use:

```mdx
---
title: "StockBuddy"
summary: "面向腾讯自选股 APP 与微证券小程序的金融助手平台，覆盖中心化 Cron、Agent 执行轨迹、多 Session 对话和用户文件空间。"
publishedAt: "2026-09-07"
image: "/images/projects/stockbuddy-cover.svg"
tag: "实习项目"
---
```

- [ ] **Step 2: Write the project sections**

Use the existing Chinese section structure:

```mdx
## 项目背景
## 我的职责
## 系统拆解
## 关键实现
## 技术栈
```

Cover the six resume-backed areas from the design. Do not add unverified performance, traffic, latency, success-rate, or business-impact numbers.

- [ ] **Step 3: Create the cover SVG**

Create a 1200x675 dark neutral cover using the established project cover style. Include `StockBuddy`, `Cron Control Plane`, and a compact flow showing `Job -> Run -> Checkpoint -> Delivery`. Use SVG primitives and existing neutral/cyan visual language; do not embed external images.

- [ ] **Step 4: Put StockBuddy first**

Set the exact order:

```ts
const projectOrder = ["stockbuddy", "gage", "financial-memory", "ksmart", "mydb"];
```

- [ ] **Step 5: Commit StockBuddy**

```powershell
git add src/app/work/projects/stockbuddy.mdx public/images/projects/stockbuddy-cover.svg src/components/work/Projects.tsx
git commit -m "feat: add StockBuddy case study"
```

### Task 4: Restore Financial Memory And Remove HiThinking CLI

**Files:**
- Create: `src/app/work/projects/financial-memory.mdx`
- Create: `public/images/projects/financial-memory-cover.svg`
- Delete: `src/app/work/projects/hithinking-cli.mdx`
- Delete: `public/images/projects/hithinking-cli-cover.svg`

- [ ] **Step 1: Restore financial-memory frontmatter**

Use:

```mdx
---
title: "金融助手长期记忆服务"
summary: "面向投顾类 AI Agent 的长期记忆服务，支持结构化写入、跨轮召回、状态过滤、审计回放与删除治理。"
publishedAt: "2026-05-29"
image: "/images/projects/financial-memory-cover.svg"
tag: "实习项目"
---
```

- [ ] **Step 2: Restore only resume-backed implementation details**

The page must include:

```text
用户画像 / 交互偏好 / 实体状态 / 投资事件
prepareTurn / commitTurn / MemoryPack
SQLite sidecar
STATE 覆盖 / EVENT 追加
用户隔离 / 状态过滤 / 敏感拒写 / 审计回放 / 删除治理
```

Do not reuse HiThinking CLI concepts such as `/memory`, `/save`, `project/global scope`, `LongTermMemory`, or `ConversationMemory`.

- [ ] **Step 3: Restore the cover**

Create a 1200x675 cover showing the pipeline `prepareTurn -> MemoryPack -> commitTurn` and the two write semantics `STATE overwrite` and `EVENT append`, using the same SVG visual family as the other project covers.

- [ ] **Step 4: Delete HiThinking CLI files**

Delete exactly:

```text
src/app/work/projects/hithinking-cli.mdx
public/images/projects/hithinking-cli-cover.svg
```

- [ ] **Step 5: Commit the project replacement**

```powershell
git add src/app/work/projects/financial-memory.mdx public/images/projects/financial-memory-cover.svg src/app/work/projects/hithinking-cli.mdx public/images/projects/hithinking-cli-cover.svg
git commit -m "feat: restore financial memory internship project"
```

### Task 5: Publish The Latest Resume And Align OpenSpec

**Files:**
- Replace: `public/resume/shan-wenjie-resume.pdf`
- Modify: `openspec/changes/sync-portfolio-with-resume/proposal.md`
- Modify: `openspec/changes/sync-portfolio-with-resume/design.md`
- Modify: `openspec/changes/sync-portfolio-with-resume/tasks.md`
- Modify: `openspec/changes/sync-portfolio-with-resume/specs/portfolio-content/spec.md`

- [ ] **Step 1: Replace the public PDF**

Run:

```powershell
Copy-Item -LiteralPath 'C:\Users\admin\Desktop\单文杰_东南大学_后端开发_秋招简历 (1).pdf' -Destination 'public\resume\shan-wenjie-resume.pdf' -Force
```

- [ ] **Step 2: Verify the PDF identity**

Run:

```powershell
Get-FileHash -Algorithm SHA256 'C:\Users\admin\Desktop\单文杰_东南大学_后端开发_秋招简历 (1).pdf','public\resume\shan-wenjie-resume.pdf'
```

Expected: both SHA256 hashes are identical.

- [ ] **Step 3: Update the active OpenSpec change**

Make the active change require Tencent FIT, StockBuddy, the updated 同花顺 dates, restored financial-memory content, the five-project order, and absence of HiThinking CLI. Remove statements that describe HiThinking CLI as selected work.

- [ ] **Step 4: Validate OpenSpec**

Run:

```powershell
openspec.cmd validate sync-portfolio-with-resume --strict
openspec.cmd validate --all
```

Expected: both commands pass with zero invalid changes.

- [ ] **Step 5: Commit resume and specification changes**

```powershell
git add public/resume/shan-wenjie-resume.pdf openspec/changes/sync-portfolio-with-resume
git commit -m "docs: sync portfolio with autumn recruitment resume"
```

### Task 6: Verify, Review, And Deploy

**Files:**
- Verify: all modified portfolio files

- [ ] **Step 1: Run content verification**

```powershell
npm run verify:content
```

Expected: every check prints `PASS`, including Tencent FIT, StockBuddy, financial memory, absence of HiThinking CLI, Chinese labels, and absence of audio.

- [ ] **Step 2: Run the production build**

```powershell
npm run build
```

Expected generated project routes:

```text
/work/stockbuddy
/work/gage
/work/financial-memory
/work/ksmart
/work/mydb
```

Expected: `/work/hithinking-cli` is absent from static parameters.

- [ ] **Step 3: Review the built content**

Check the generated HTML or local preview for `/`, `/about`, `/work`, and all five project routes. Confirm Tencent appears before 同花顺, StockBuddy is first, technical skills remain two categories, and no page contains `HiThinking CLI`, `简历里`, `面试里`, or `可聊点`.

- [ ] **Step 4: Deploy to Vercel production**

Use the existing Vercel project link and authenticated CLI configuration. Do not write an access token into repository files or the plan.

- [ ] **Step 5: Verify production**

Request these URLs and require HTTP 200:

```text
https://kanny.click/
https://kanny.click/about
https://kanny.click/work
https://kanny.click/work/stockbuddy
https://kanny.click/work/gage
https://kanny.click/work/financial-memory
https://kanny.click/work/ksmart
https://kanny.click/work/mydb
https://kanny.click/resume/shan-wenjie-resume.pdf
```

Require HTTP 404 for:

```text
https://kanny.click/work/hithinking-cli
```

- [ ] **Step 6: Record final evidence**

Report the deployment URL, the alias `https://kanny.click`, verification/build results, generated routes, and any command that could not run. Do not expose authentication tokens.
