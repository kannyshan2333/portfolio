# Design: Resume-Aligned Portfolio Content Update

## Chosen Approach

Keep the existing Magic Portfolio implementation and update only the content layer, project MDX case studies, static assets, and verification script. The site already uses the desired Next.js + Once UI + MDX architecture, so a framework migration is unnecessary.

The website should become a resume companion:

- Home stays concise and points to the strongest work.
- Home must lead with the person and role, not a single project badge.
- About carries the updated professional profile, skill groups, education, and internship timeline.
- Work carries four case-study pages with deeper detail than the resume.
- The updated PDF is available as a download.
- Optional music exists as a small user-controlled enhancement, not as a primary experience.

## Content Model

### About

About should summarize the updated resume without copying every bullet verbatim. It should include:

- Role: `JAVA 后端开发实习生 / AI Agent 开发`.
- Education: 东南大学 and 南京信息工程大学.
- Skills:
  - Java 后端
  - 中间件与存储
  - AI Agent 工程化
  - AI 应用开发
  - 工程工具
- Internship:
  - Company: 浙江核新同花顺网络信息股份有限公司
  - Department: NLP 部门
  - Role: AI Agent 开发
  - Timeframe: 2026.01 - 至今
  - Two project groups: 通用AI评估和计量引擎 and 金融助手长期记忆服务.

### Work

Work should expose four selected works in this order:

1. 通用AI评估和计量引擎
2. Financial Memory Service
3. Ksmart
4. MYDB

`PaiSmart` should no longer be shown publicly. If the old `/work/paismart` route still exists, it should either be removed from generated navigation/listing or replaced with `/work/ksmart`. A redirect is optional but not required for local resume use.

### Home Hero

The Home hero should not render Magic Portfolio's `featured` badge with a single project name. That badge makes the page feel like a single-project landing page and creates the wrong hierarchy for a resume website. Implementation should either:

- Disable `home.featured.display`, or
- Replace it with a neutral identity/status label such as `Resume Portfolio` or `Java Backend / AI Agent Engineering` that does not link to one project.

Selected projects may still appear below the hero, but the first viewport must prioritize identity, role, direction, About, Work, Contact, and Resume.

### Resume PDF

The source PDF is `C:\Users\admin\Desktop\单文杰 (1).pdf`. Implementation should copy it to:

```text
public/resume/shan-wenjie-resume.pdf
```

The site should link to `/resume/shan-wenjie-resume.pdf`. The link text should be `Download Resume` or `下载简历`.

### Optional Music Control

The site may include a small music control, but it must preserve resume-site professionalism:

- Audio is off by default.
- Audio starts only after an explicit user click or keyboard activation.
- The control is visually small and secondary, such as a bottom-right icon button.
- The control has an accessible label such as `Play background music` / `Pause background music`.
- The control persists play/pause state only within the current browser session unless implementation already has a user-preference pattern.
- If no local file exists at `/audio/focus-loop.mp3`, the control should be hidden rather than showing a broken button.
- No remote audio URLs, autoplay, playlist embeds, or third-party music widgets.
- The audio file must be local, lightweight, and legally usable.

## Alternatives Rejected

### Full visual redesign

Rejected because the user asked whether the website needs content completion after resume optimization. The existing Magic Portfolio structure is already suitable; changing visuals would increase scope and risk.

### Keep only three projects

Rejected because the updated resume adds `金融助手长期记忆服务`, which is a high-signal AI Agent engineering project and should appear on the website.

### Keep `PaiSmart` for continuity

Rejected because the resume now names the project `Ksmart`. The resume and website should not disagree on a public project name.

## Data And Control Flow

```text
Updated resume PDF
  -> manual extraction and content comparison
  -> src/resources/content.tsx for identity/about/work summaries
  -> src/app/work/projects/*.mdx for detailed case studies
  -> public/resume/shan-wenjie-resume.pdf for downloadable resume
  -> scripts/verify-magic-portfolio.mjs for content drift checks
```

The user-facing page generation remains handled by the existing Magic Portfolio route and MDX pipeline.

## Risks And Mitigations

### Risk: Website becomes too dense

Mitigation: Keep About summaries compact and move deep technical detail into Work MDX pages.

### Risk: Resume and website drift again

Mitigation: Add verification checks for terms that represent the latest resume: `通用AI评估和计量引擎`, `Ksmart`, `金融助手长期记忆服务`, `mem0`, `AgentRuntime`, `BenchmarkKit`, `SWE-bench Pro`, `TerminalBench 2.0`, `ForecastBench`, `Spring Security`, `JWT`, `RBAC`, `SSE`, `6 万条`, `120ms`, and `1ms`.

### Risk: Old route or old name still appears

Mitigation: Verification must fail if public source content still contains `PaiSmart`.

### Risk: Broken resume download

Mitigation: Verification must check that `public/resume/shan-wenjie-resume.pdf` exists and that site source references `/resume/shan-wenjie-resume.pdf`.

### Risk: Music makes the portfolio feel unprofessional

Mitigation: Keep audio opt-in, muted by default, visually secondary, and easy to pause. Do not show the control if no local audio asset exists.

## Migration And Rollout

1. Update OpenSpec tasks first.
2. Wait for user approval.
3. Implement content and MDX updates.
4. Run content verification, lint, and build.
5. Render or open local preview for Home, About, Work, and each Work detail page.
6. Do not archive the OpenSpec change unless the user explicitly requests it.

## Drift Guardrails

In scope:

- Resume-aligned content updates.
- Work project additions/renames.
- Resume PDF copy and link.
- Optional manual music control with a local audio asset.
- Verification script updates.

Out of scope:

- Visual redesign.
- New CMS.
- Blog/Gallery activation.
- Changing framework or deployment target.
- Changing GitHub username.
- Autoplaying music or adding third-party audio services.

Verification commands:

```powershell
npm run verify:content
npm run lint
npm run build
openspec validate sync-portfolio-with-resume --strict
openspec validate --all
```

Rollback behavior:

- Revert content/MDX/public asset changes for this change only.
- Keep OpenSpec files until the user decides whether to revise or archive.
