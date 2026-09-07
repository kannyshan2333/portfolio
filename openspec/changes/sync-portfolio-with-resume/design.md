# Design: Resume-Aligned Portfolio Content Update

## Chosen Approach

Keep the existing Magic Portfolio implementation and update only the content layer, project MDX case studies, static assets, and verification script. The site already uses the desired Next.js + Once UI + MDX architecture, so a framework migration is unnecessary.

The website should become a resume companion:

- Home stays concise and points to the strongest work.
- Home must lead with the person and role, not a single project badge.
- About carries the updated professional profile, skill groups, education, and internship timeline.
- Work carries four case-study pages with deeper detail than the resume.
- The updated PDF is available as a download.
- Public UI labels are Chinese, while technical terms such as AgentRuntime, Spring Security, JWT, and RAG remain as domain terms.
- Background music/audio is removed to keep the resume site professional and fast.

## Content Model

### About

About should summarize the updated resume without copying every bullet verbatim. It should include:

- Role: `后端开发`.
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
2. 金融助手长期记忆服务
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

The site should link to `/resume/shan-wenjie-resume.pdf`. The visible link text should be Chinese, such as `简历` or `下载简历`.

### Chinese Public Copy

The site should not expose Magic Portfolio template labels in public-facing UI. Replace navigation labels, project actions, project detail headings, date labels, contact labels, and metadata titles with Chinese equivalents:

- `Home` -> `首页`
- `About` -> `关于`
- `Work` / `Projects` -> `项目` / `项目经历`
- `Profile` -> `个人简介`
- `Internship` -> `实习经历`
- `Education` -> `教育经历`
- `Skills` -> `技术能力`
- `Read case study` -> `查看详情`
- `Related projects` -> `相关项目`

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

### Risk: Audio slows mobile loading or distracts interviewers

Mitigation: Do not include background music, audio elements, autoplay attributes, remote audio URLs, or third-party music widgets.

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
- Chinese public UI label updates.
- Audio removal and audio regression checks.
- Verification script updates.

Out of scope:

- Visual redesign.
- New CMS.
- Blog/Gallery activation.
- Changing framework or deployment target.
- Changing GitHub username.
- Adding background music or third-party audio services.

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
