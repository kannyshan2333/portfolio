## ADDED Requirements

### Requirement: Portfolio content matches the updated resume

The portfolio SHALL reflect the updated resume at `C:\Users\admin\Desktop\单文杰 (1).pdf` as the source of truth for public positioning, skills, internship content, selected work, and resume download.

#### Scenario: Updated role and profile are visible

- **GIVEN** a visitor opens the portfolio Home or About page
- **WHEN** they read the profile content
- **THEN** the site communicates `后端开发` positioning
- **AND** the site identifies 单文杰 as an 东南大学硕士 student and 浙江核新同花顺 AI Agent intern
- **AND** the site does not show stale template identities or `LuN3cy`

#### Scenario: Home hero is person-first

- **GIVEN** a visitor opens the Home page
- **WHEN** the first viewport renders
- **THEN** the hero prioritizes 单文杰's identity, role, direction, and navigation actions
- **AND** the hero does not show a single-project-specific featured badge
- **AND** any selected project promotion appears below the hero or on the Work page instead of dominating the first viewport

#### Scenario: Skills match resume categories

- **GIVEN** a visitor opens the About page
- **WHEN** they read the skills section
- **THEN** the site includes Java 后端, 中间件与存储, AI Agent 工程化, AI 应用开发, and 工程工具 categories
- **AND** the skills mention representative terms from the resume including JUC, JVM, MVCC, Tool Calling, MCP, 长期记忆, Trace, Embedding, BM25, Rerank, Prompt, Spring AI, mem0, Docker, Git, Linux, Cursor, Claude Code, Codex, and OpenSpec

### Requirement: Internship section includes both updated internship projects

The portfolio SHALL show both internship projects from the updated resume under the 同花顺/NLP department internship context.

#### Scenario: AI evaluation engine internship project is current

- **GIVEN** a visitor opens the About page or 通用AI评估和计量引擎 work page
- **WHEN** they read the 通用AI评估和计量引擎 content
- **THEN** the site describes 通用AI评估和计量引擎 as a configuration-driven AI Agent evaluation platform for internal financial models, general LLMs, and Agent Benchmark scenarios
- **AND** the site mentions Trace 采集, model inference, tool calls, sandbox execution, verification results, external harness integration, and failure attribution

#### Scenario: Financial memory internship project is present

- **GIVEN** a visitor opens the About page or Work page
- **WHEN** they read internship or selected work content
- **THEN** the site includes `金融助手长期记忆服务`
- **AND** the site describes it as a mem0 fork-based long-term memory service for investment-advisor AI Agents
- **AND** the site mentions user profile, interaction preference, financial entity state, historical investment events, memory write, recall, filter, audit, and replay

### Requirement: Work list uses resume-aligned selected projects

The Work page SHALL expose selected projects that match the updated resume naming and priority.

#### Scenario: Work page project set is correct

- **GIVEN** a visitor opens `/work`
- **WHEN** the work list renders
- **THEN** it includes 通用AI评估和计量引擎, 金融助手长期记忆服务, Ksmart, and MYDB
- **AND** it does not publicly show `PaiSmart`
- **AND** 通用AI评估和计量引擎 and Financial Memory are identifiable as internship projects
- **AND** Ksmart and MYDB are identifiable as project experience or independent projects

#### Scenario: Ksmart replaces PaiSmart

- **GIVEN** the site source and public pages are built
- **WHEN** content is searched
- **THEN** public-facing source SHALL use `Ksmart`
- **AND** public-facing source SHALL NOT use `PaiSmart`
- **AND** the Ksmart page SHALL describe an enterprise RAG knowledge-base platform using Spring Boot 3.4, Spring AI, Elasticsearch 8, Kafka, Redis, and MinIO

### Requirement: Project detail pages include resume-specific technical depth

Each selected work detail page SHALL include concrete architecture, responsibility, and outcome details from the updated resume.

#### Scenario: AI evaluation engine detail includes runtime architecture

- **GIVEN** a visitor opens the 通用AI评估和计量引擎 work detail page
- **WHEN** they read the architecture and implementation sections
- **THEN** the page mentions AgentRuntime, TrialManager, External Harness, Harbor or Docker sandbox abstraction, Tool IR, Tau2, TerminalBench 2.0, SWE-bench-style tasks, ForecastBench, pass@k, and structured scoring

#### Scenario: Financial memory detail includes memory architecture

- **GIVEN** a visitor opens the Financial Memory work detail page
- **WHEN** they read the architecture and implementation sections
- **THEN** the page mentions mem0, MIRIX, typed memory, UserCore, InteractionPreference, FinancialEntityFact, InvestmentEvent, prepareTurn, commitTurn, decisionToken, turnHash, SQLite sidecar, memory_record_index, state_index, audit_log, STATE overwrite, EVENT append, soft delete, export, replay, consistency check, OpenSpec, and TDD

#### Scenario: Ksmart detail includes RAG and auth implementation

- **GIVEN** a visitor opens the Ksmart work detail page
- **WHEN** they read the architecture and implementation sections
- **THEN** the page mentions MinIO, Kafka, Tika, text splitting, Embedding, index writing, Redis Bitmap, BM25, vector retrieval, Rerank, Spring Security, JWT, RBAC, and SSE streaming answers

#### Scenario: MYDB detail includes database internals and performance result

- **GIVEN** a visitor opens the MYDB work detail page
- **WHEN** they read the architecture and implementation sections
- **THEN** the page mentions Java NIO FileChannel, ByteBuffer, DataManager, B+ tree clustered index, WAL, 2PL, MVCC, repeatable read, SQL parser, custom Socket protocol, CRUD, multi-client connections, 60k-record pressure test, full scan around 120ms, and indexed query around 1ms

### Requirement: Updated resume PDF is downloadable

The portfolio SHALL provide the optimized resume PDF as a static downloadable asset.

#### Scenario: Resume download exists

- **GIVEN** the site is built
- **WHEN** a visitor activates the resume link
- **THEN** the link points to `/resume/shan-wenjie-resume.pdf`
- **AND** the file exists under `public/resume/shan-wenjie-resume.pdf`
- **AND** the file content comes from `C:\Users\admin\Desktop\单文杰 (1).pdf`

### Requirement: Background audio is absent

The portfolio SHALL NOT include background music or audio controls.

#### Scenario: Site has no audio behavior

- **GIVEN** a visitor opens any portfolio page
- **WHEN** the page first loads
- **THEN** no audio plays automatically
- **AND** no music control is rendered
- **AND** no request is made for `/audio/focus-loop.mp3`
- **AND** the source does not include `<audio>`, `autoPlay`, remote audio URLs, playlist embeds, or third-party music widgets

### Requirement: Verification prevents resume drift

The project SHALL include automated checks that detect stale portfolio content after the resume sync.

#### Scenario: Content verification checks resume terms

- **GIVEN** a developer runs `npm run verify:content`
- **WHEN** the command scans site source and public assets
- **THEN** it passes only if updated resume terms are present, including 通用AI评估和计量引擎, Ksmart, 金融助手长期记忆服务, mem0, AgentRuntime, TrialManager, External Harness, TerminalBench 2.0, pass@k, Spring Security, JWT, RBAC, Redis Bitmap, SSE, DataManager, PageCache, 120ms, and 1ms
- **AND** it fails if public-facing content still includes `PaiSmart`
- **AND** it fails if `/resume/shan-wenjie-resume.pdf` is missing
- **AND** it fails if English Magic Portfolio template labels return to public-facing UI
- **AND** it fails if background music or audio behavior returns
