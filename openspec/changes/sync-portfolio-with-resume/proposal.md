# Proposal: Sync Portfolio Website With Updated Resume

## Why

The updated resume at `C:\Users\admin\Desktop\单文杰 (1).pdf` contains stronger and more current content than the current Magic Portfolio site. The website still reflects an older content model:

- It lists `PaiSmart`, while the resume now uses `Ksmart`.
- It omits the internship project `金融助手长期记忆服务`.
- Its AI evaluation engine page lacks the resume's newer runtime architecture details such as `AgentRuntime`, `TrialManager`, `BenchmarkKit`, `Verifier`, `ArtifactSink`, dual-mode scheduling, Tool IR, and current benchmark coverage.
- Its Ksmart/PaiSmart and MYDB pages omit concrete implementation details and measurable outcomes from the resume.
- It does not expose the optimized resume PDF as a first-class download.

Because the website is intended for resume links, the public site should be consistent with the latest resume and should emphasize the highest-signal AI Agent engineering work.

## What Changes

- Update site identity and About content to match the updated resume's role: `JAVA 后端开发实习生 / AI Agent 开发`.
- Expand skills to cover Java/JUC/JVM, middleware/storage, AI Agent engineering, AI application development, and engineering tools.
- Update internship content with two internship projects:
  - `通用AI评估和计量引擎`
  - `金融助手长期记忆服务`
- Replace public project name `PaiSmart` with `Ksmart`.
- Update Work entries and MDX pages to include four selected works:
  - 通用AI评估和计量引擎
  - Financial Memory Service
  - Ksmart
  - MYDB
- Copy the updated resume PDF into `public/resume/shan-wenjie-resume.pdf` and expose a download link.
- Add an optional, manually activated background music control for users who want ambiance while browsing.
- Extend verification scripts to check for resume-aligned content and prevent stale names such as `PaiSmart`.

## Impact

Likely files changed:

- `src/resources/content.tsx`
- `src/app/work/projects/gage.mdx`
- `src/app/work/projects/financial-memory.mdx`
- `src/app/work/projects/ksmart.mdx`
- `src/app/work/projects/mydb.mdx`
- `public/images/projects/*`
- `public/resume/shan-wenjie-resume.pdf`
- `public/audio/focus-loop.mp3` if the user provides an audio file
- A small music control component or scoped content/component file if the template has no existing audio control
- `scripts/verify-magic-portfolio.mjs`
- Possibly the work listing logic if project ordering or route names need adjustment.

Files that must not change:

- `legacy-static/**`
- `node_modules/**`
- `.next/**`
- Magic Portfolio framework internals unless content rendering requires a small, scoped component adjustment.

## Non-goals

- Do not redesign the visual system.
- Do not change the Once UI/Magic Portfolio architecture.
- Do not add Blog or Gallery.
- Do not introduce a CMS.
- Do not create fake demos or fake repository links.
- Do not autoplay audio.
- Do not fetch remote music or depend on a third-party audio service.
- Do not change GitHub identity from `shanwenjie2333` unless the user explicitly requests it.
- Do not archive this OpenSpec change automatically.
