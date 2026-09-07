# Proposal: Sync Portfolio Website With Updated Resume

## Why

The updated resume at `C:\Users\admin\Desktop\单文杰 (1).pdf` is intentionally concise for job delivery, while the portfolio should work as the expanded companion for interviewers. The site needs to keep the same facts as the resume, but add project context, responsibility boundaries, architecture decisions, verification signals, and technical talking points.

The previous site still had several mismatches:

- It listed stale or template-style English UI labels such as `Overview`, `My Role`, and `Read case study`.
- It listed `PaiSmart`, while the resume now uses `Ksmart`.
- It omitted or under-explained the internship project `金融助手长期记忆服务`.
- Its AI evaluation engine page lacked the resume's newer runtime details such as `AgentRuntime`, `TrialManager`, external harness integration, sandbox execution, and pass@k-style metrics.
- It did not expose the latest optimized resume PDF as the static resume download.

## What Changes

- Update site identity and About content to use the concise public role: `后端开发`.
- Keep public navigation, section titles, project actions, project detail headings, dates, contact labels, and resume actions in Chinese.
- Expand skills to cover Java 后端, 中间件与存储, AI Agent 工程化, AI 应用开发, and 工程工具.
- Update internship content with two internship projects:
  - `通用AI评估和计量引擎`
  - `金融助手长期记忆服务`
- Replace public project name `PaiSmart` with `Ksmart`.
- Update Work entries and MDX pages to include four selected works:
  - 通用AI评估和计量引擎
  - 金融助手长期记忆服务
  - Ksmart
  - MYDB
- Copy the updated resume PDF into `public/resume/shan-wenjie-resume.pdf` and expose a Chinese `简历` link.
- Remove background music/audio from the site.
- Extend verification scripts to check resume-aligned content, Chinese UI labels, stale names, and absence of audio.

## Impact

Likely files changed:

- `src/resources/content.tsx`
- `src/app/work/projects/gage.mdx`
- `src/app/work/projects/financial-memory.mdx`
- `src/app/work/projects/ksmart.mdx`
- `src/app/work/projects/mydb.mdx`
- `src/components/ProjectCard.tsx`
- `src/components/Header.tsx`
- `src/app/about/page.tsx`
- `src/app/work/[slug]/page.tsx`
- `src/utils/formatDate.ts`
- `public/resume/shan-wenjie-resume.pdf`
- `scripts/verify-magic-portfolio.mjs`

Files that must not change:

- `legacy-static/**`
- `node_modules/**`
- `.next/**`
- Magic Portfolio framework internals unless content rendering requires a small, scoped component adjustment.

## Non-goals

- Do not redesign the visual system in this change.
- Do not change the Once UI/Magic Portfolio architecture.
- Do not add Blog or Gallery.
- Do not introduce a CMS.
- Do not create fake demos or fake repository links.
- Do not add background music, autoplay audio, remote music, or third-party audio widgets.
- Do not change GitHub identity from `shanwenjie2333` unless the user explicitly requests it.
- Do not archive this OpenSpec change automatically.
