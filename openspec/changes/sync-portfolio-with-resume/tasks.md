# Tasks: Sync Portfolio With Updated Resume

- [ ] 1. Update `src/resources/content.tsx` home/about copy to match the updated resume role, skill groups, internship company, NLP department, and two internship projects.
- [ ] 2. Remove the project-specific `home.featured` hero badge, or replace it with a neutral identity/status label that does not link to one project.
- [ ] 3. Replace public project naming from `PaiSmart` to `Ksmart` in content, work listing, project metadata, and public routes.
- [ ] 4. Update `src/app/work/projects/gage.mdx` with the latest 通用AI评估和计量引擎 details: AgentRuntime, TrialManager, BenchmarkKit, Verifier, ArtifactSink, dual-mode scheduling, Harbor BaseEnvironment/provider abstraction, Tool IR, SWE-bench Pro, TerminalBench 2.0, ForecastBench, and metrics.
- [ ] 5. Add `src/app/work/projects/financial-memory.mdx` for 金融助手长期记忆服务, covering mem0 fork, typed memory, prepareTurn/commitTurn, SQLite sidecar, governance APIs, OpenSpec/TDD, and 120 passing tests.
- [ ] 6. Add or replace `src/app/work/projects/ksmart.mdx` with Ksmart RAG platform content from the resume, including MinIO/Kafka pipeline, Tika parsing, Redis Bitmap, BM25 + vector + Rerank, Spring Security + JWT, RBAC, and SSE.
- [ ] 7. Update `src/app/work/projects/mydb.mdx` with SQL parser, custom Socket protocol, DataManager, WAL, 2PL + MVCC, repeatable read, and the 60k-record 120ms-to-1ms performance result.
- [ ] 8. Copy `C:\Users\admin\Desktop\单文杰 (1).pdf` to `public/resume/shan-wenjie-resume.pdf` and expose a `Download Resume` / `下载简历` link.
- [ ] 9. Add or update project cover assets for `financial-memory` and `ksmart`; remove or stop referencing stale `paismart` assets.
- [ ] 10. Add an optional music control that is hidden unless `public/audio/focus-loop.mp3` exists; it must be off by default, user-activated, pauseable, keyboard accessible, and not tied to any remote audio service.
- [ ] 11. Extend `scripts/verify-magic-portfolio.mjs` to require updated resume terms, fail on stale `PaiSmart` public content, and fail if a visible music control can reference a missing audio file.
- [ ] 12. Run `npm run verify:content` and fix any missing resume-aligned content.
- [ ] 13. Run `npm run lint` and fix lint issues without unrelated refactors.
- [ ] 14. Run `npm run build` and fix route/MDX/build issues.
- [ ] 15. Run `openspec validate sync-portfolio-with-resume --strict`.
- [ ] 16. Run `openspec validate --all`.
- [ ] 17. Preview Home, About, Work, 通用AI评估和计量引擎, Financial Memory, Ksmart, and MYDB locally; verify Chinese text renders correctly, project order is correct, no `PaiSmart` appears publicly, the hero does not show a project-specific featured badge, and music does not autoplay.
- [x] 18. Rename the public GAGE display name to `通用AI评估和计量引擎` in Home/About/Work content, the project MDX title, the project cover SVG, and content verification checks while keeping the existing `/work/gage` route stable.
