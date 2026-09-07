# Design: Resume-Aligned Portfolio Content Update

## Chosen Approach

Keep the existing Next.js, Once UI, and MDX architecture. Profile, internship, education, and skill summaries remain in `src/resources/content.tsx`; each selected project remains an MDX case study; `Projects.tsx` controls explicit project order; the latest PDF remains a static public asset.

## Content Model

### Home And About

- Public role: `后端开发`.
- Current internship: `腾讯 · FIT 部门 · AI Native 工程师`, `2026.06 - 至今`.
- Previous internship: `同花顺 · NLP 部门 · Agent 开发`, `2026.01 - 2026.05`.
- Education remains 东南大学 and 南京信息工程大学.
- Skills contain exactly `传统后端` and `AI Agent / AI 应用工程化`.

### Work

The Work page uses this order:

1. StockBuddy
2. 通用 AI 评测和计量引擎
3. 金融助手长期记忆服务
4. KSmart
5. MYDB

`HiThinking CLI` and `/work/hithinking-cli` must not be generated or referenced.

### Project Facts

- StockBuddy covers centralized Cron with Job/Run state, CAS Claim and idempotency; OpenClaw Cron Provider and cron-bridge; append-only execution checkpoints; multi-Session WebSocket/Redis messaging; COS/MySQL user file space; and answer feedback.
- The evaluation engine covers ReAct, Function Calling, environment leases, built-in Harness/external Agent execution, External Harness, Harbor, ForecastBench, and Tau2.
- Financial memory covers structured user/profile/state/event memory, prepareTurn/commitTurn, MemoryPack, SQLite sidecar, STATE overwrite, EVENT append, isolation, filtering, sensitive-write rejection, audit replay, and deletion governance.

## Guardrails

- The website may explain architecture and responsibility boundaries but must not invent metrics.
- Public content must not use the removed evaluation terms `AgentRuntime`, `TrialManager`, `TerminalBench 2.0`, or `pass@k` as current resume facts.
- Public labels and section headings remain Chinese; technical proper nouns may remain English.
- Background audio stays removed.

## Verification

Run:

```powershell
npm run verify:content
npm run build
openspec.cmd validate sync-portfolio-with-resume --strict
openspec.cmd validate --all
```

Preview Home, About, Work, and all five project pages before production deployment.
