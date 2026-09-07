# Tasks: Sync Portfolio With Updated Resume

- [x] 1. Update `src/resources/content.tsx` home/about copy to match the updated resume role, skill groups, internship company, NLP department, and two internship projects.
- [x] 2. Remove the project-specific `home.featured` hero badge, or replace it with a neutral identity/status label that does not link to one project.
- [x] 3. Replace public project naming from `PaiSmart` to `Ksmart` in content, work listing, project metadata, and public routes.
- [x] 4. Update `src/app/work/projects/gage.mdx` with the latest 通用AI评估和计量引擎 details: AgentRuntime, TrialManager, external harness, sandbox execution, Tool IR, Tau2, TerminalBench 2.0, SWE-bench-style tasks, ForecastBench, pass@k, and metrics.
- [x] 5. Add `src/app/work/projects/financial-memory.mdx` for 金融助手长期记忆服务, covering mem0 fork, typed memory, prepareTurn/commitTurn, SQLite sidecar, governance APIs, OpenSpec/TDD, audit, replay, STATE overwrite, and EVENT append.
- [x] 6. Add or replace `src/app/work/projects/ksmart.mdx` with Ksmart RAG platform content from the resume, including MinIO/Kafka pipeline, Tika parsing, Redis Bitmap, BM25 + vector + Rerank, Spring Security + JWT, RBAC, and SSE.
- [x] 7. Update `src/app/work/projects/mydb.mdx` with SQL parser, custom Socket protocol, DataManager, PageCache, WAL, 2PL + MVCC, repeatable read, and the 60k-record 120ms-to-1ms performance result.
- [x] 8. Copy `C:\Users\admin\Desktop\单文杰 (1).pdf` to `public/resume/shan-wenjie-resume.pdf` and expose a Chinese `简历` link.
- [x] 9. Add or update project cover assets for `financial-memory` and `ksmart`; remove or stop referencing stale `paismart` assets.
- [x] 10. Remove background music from the site and verify no audio element, autoplay attribute, missing local audio request, or third-party music widget remains.
- [x] 11. Extend `scripts/verify-magic-portfolio.mjs` to require updated resume terms, fail on stale `PaiSmart` public content, fail on English template UI labels, and fail if audio returns.
- [x] 12. Run `npm run verify:content` and fix any missing resume-aligned content.
- [x] 13. Run `npm run lint` if the project lint script is supported by the installed Next.js version. Current Next.js CLI reports `next lint` as an invalid project directory, so lint is not supported by this installed version/script combination.
- [x] 14. Run `npm run build` and fix route/MDX/build issues.
- [x] 15. Run `openspec.cmd validate sync-portfolio-with-resume --strict`.
- [x] 16. Run `openspec.cmd validate --all`.
- [x] 17. Preview Home, About, Work, 通用AI评估和计量引擎, 金融助手长期记忆服务, Ksmart, and MYDB; verify Chinese text renders correctly, project order is correct, no `PaiSmart` appears publicly, the hero does not show a project-specific featured badge, and music is absent.
- [x] 18. Rename the public GAGE display name to `通用AI评估和计量引擎` in Home/About/Work content, the project MDX title, the project cover SVG, and content verification checks while keeping the existing `/work/gage` route stable.
