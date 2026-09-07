# Proposal: Sync Portfolio With Autumn Recruitment Resume

## Why

The current source of truth is `C:\Users\admin\Desktop\单文杰_东南大学_后端开发_秋招简历 (1).pdf`. It adds a Tencent FIT internship, closes the Tonghuashun internship at May 2026, and removes HiThinking CLI from selected projects. The portfolio must use the same public facts while providing more engineering context than the one-page resume.

## What Changes

- Present 单文杰 as a backend developer and Tencent FIT AI Native engineering intern.
- Show Tencent (`2026.06 - 至今`) before Tonghuashun (`2026.01 - 2026.05`).
- Keep exactly two skill groups: `传统后端` and `AI Agent / AI 应用工程化`.
- Add the Tencent `StockBuddy` case study.
- Update `通用 AI 评测和计量引擎` to the latest resume terminology.
- Restore `金融助手长期记忆服务` from the Tonghuashun experience.
- Keep `KSmart` and `MYDB`, and remove `HiThinking CLI` from content, routes, and assets.
- Publish the latest PDF at `/resume/shan-wenjie-resume.pdf`.
- Preserve the current Magic Portfolio visual system, Chinese UI, and no-audio behavior.

## Impact

Primary files include `src/resources/content.tsx`, project MDX files, project cover assets, project ordering, the public resume PDF, and `scripts/verify-magic-portfolio.mjs`.

## Non-goals

- No visual redesign, CMS, Blog, or Gallery work.
- No invented traffic, latency, success-rate, or business-impact metrics.
- No background music or third-party audio widget.
- No reintroduction of HiThinking CLI or facts that are absent from the latest resume.
